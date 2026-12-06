import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createMemoryStorage, createMockSupabase } from './mockSupabase.js'
import {
  clearHistory,
  deleteBookmark,
  deleteHistoryEntry,
  loadReading,
  recordHistory,
  saveBookmark,
} from './readingData.js'

// Two readers, Ann and Ben, each with saved spots and history, on a fresh mock database.
async function setup() {
  const client = createMockSupabase({ storage: createMemoryStorage() })
  const ids = {}
  for (const name of ['ann', 'ben']) {
    const signedUp = await client.auth.signUp({ email: `${name}@example.com`, password: 'password123' })
    ids[name] = signedUp.data.user.id
  }
  const signInAs = async (name) => {
    const { error } = await client.auth.signInWithPassword({ email: `${name}@example.com`, password: 'password123' })
    assert.equal(error, null)
    return ids[name]
  }
  for (const name of ['ann', 'ben']) {
    const id = await signInAs(name)
    await saveBookmark(client, id, { comicSlug: 'vale', chapterSlug: 'chapter-1', page: 5 })
    await saveBookmark(client, id, { comicSlug: 'other', chapterSlug: 'chapter-1', page: 2 })
    await recordHistory(client, id, { comicSlug: 'vale', chapterSlug: 'prologue', page: 1 })
    await recordHistory(client, id, { comicSlug: 'vale', chapterSlug: 'chapter-1', page: 5 })
    await recordHistory(client, id, { comicSlug: 'other', chapterSlug: 'chapter-1', page: 2 })
  }
  return { client, ids, signInAs }
}

test('deleting a saved spot removes only that comic for that reader', async () => {
  const { client, ids, signInAs } = await setup()
  await signInAs('ann')
  await deleteBookmark(client, ids.ann, 'vale')
  const ann = await loadReading(client, ids.ann)
  assert.deepEqual(ann.bookmarks.map((row) => row.comicSlug), ['other'])
  assert.equal(ann.history.length, 3, 'reading history is left alone')
  await signInAs('ben')
  assert.equal((await loadReading(client, ids.ben)).bookmarks.length, 2, "Ben's spots are untouched")
})

test('deleting one history entry removes only that chapter', async () => {
  const { client, ids, signInAs } = await setup()
  await signInAs('ann')
  await deleteHistoryEntry(client, ids.ann, 'vale', 'chapter-1')
  const ann = await loadReading(client, ids.ann)
  assert.deepEqual(
    ann.history.map((row) => `${row.comicSlug}/${row.chapterSlug}`).sort(),
    ['other/chapter-1', 'vale/prologue'],
  )
  assert.equal(ann.bookmarks.length, 2, 'saved spots are left alone')
})

test('clearing history empties it but keeps saved spots, and only for that reader', async () => {
  const { client, ids, signInAs } = await setup()
  await signInAs('ann')
  await clearHistory(client, ids.ann)
  const ann = await loadReading(client, ids.ann)
  assert.equal(ann.history.length, 0)
  assert.equal(ann.bookmarks.length, 2)
  await signInAs('ben')
  assert.equal((await loadReading(client, ids.ben)).history.length, 3, "Ben's history is untouched")
})

test("a reader cannot delete someone else's rows", async () => {
  const { client, ids, signInAs } = await setup()
  await signInAs('ben')
  // Ben aims at Ann's rows by id: nothing of Ann's is removed.
  await deleteBookmark(client, ids.ann, 'vale')
  await deleteHistoryEntry(client, ids.ann, 'vale', 'chapter-1')
  await clearHistory(client, ids.ann)
  await signInAs('ann')
  const ann = await loadReading(client, ids.ann)
  assert.equal(ann.bookmarks.length, 2)
  assert.equal(ann.history.length, 3)
})

test('deleting something that is not there is not an error', async () => {
  const { client, ids, signInAs } = await setup()
  await signInAs('ann')
  await deleteBookmark(client, ids.ann, 'no-such-comic')
  await deleteHistoryEntry(client, ids.ann, 'vale', 'chapter-99')
  assert.equal((await loadReading(client, ids.ann)).bookmarks.length, 2)
})

test('delete helpers refuse empty names', async () => {
  const { client, ids, signInAs } = await setup()
  await signInAs('ann')
  await assert.rejects(deleteBookmark(client, ids.ann, ''), /comic is required/)
  await assert.rejects(deleteHistoryEntry(client, ids.ann, 'vale', ''), /comic and a chapter are required/)
})

test('signed-out delete is refused', async () => {
  const { client, ids } = await setup()
  await client.auth.signOut()
  await assert.rejects(deleteBookmark(client, ids.ann, 'vale'), /permission denied/)
})
