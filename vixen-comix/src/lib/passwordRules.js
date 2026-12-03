// The rules a new password must meet. They match the Supabase setting
// (Authentication > Sign In / Providers > Email > Password requirements:
// lowercase, uppercase, digits and symbols). If you change that setting,
// change the rules here too, so readers get a clear message before they submit.

export const MIN_PASSWORD_LENGTH = 8;

// Shown under the password box when someone is choosing a new password.
export const PASSWORD_RULES_TEXT =
  "Use at least 8 characters, with a lowercase letter, an uppercase letter, a number and a symbol such as ! or ?.";

// The same symbols Supabase counts.
const SYMBOLS = "!@#$%^&*()_+-=[]{};':\"\\|<>?,./`~";

// Returns a short message saying what is missing, or null when the password is fine.
export function passwordProblem(password) {
  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters for your password.`;
  }
  const missing = [];
  if (!/[a-z]/.test(password)) missing.push("a lowercase letter");
  if (!/[A-Z]/.test(password)) missing.push("an uppercase letter");
  if (!/[0-9]/.test(password)) missing.push("a number");
  if (![...password].some((character) => SYMBOLS.includes(character))) {
    missing.push("a symbol such as ! or ?");
  }
  if (missing.length === 0) return null;
  const last = missing.pop();
  const list = missing.length > 0 ? `${missing.join(", ")} and ${last}` : last;
  return `Your password also needs ${list}.`;
}
