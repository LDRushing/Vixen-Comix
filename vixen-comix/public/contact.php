<?php
/*
 * Contact form endpoint for vixencomix.art (IONOS shared hosting, PHP).
 *
 * The Contact page posts JSON {name, email, message, website} here. The message
 * is emailed to CONTACT_TO. Nothing is stored on the server except a short-lived,
 * scrambled record used to limit how many messages one visitor can send.
 *
 * No passwords or keys are needed: the message is sent with PHP's mail().
 * Written to run on PHP 7.2 or newer.
 */

// ---- Settings -------------------------------------------------------------
const CONTACT_TO = 'faeriecongress@vixencomix.art';
const CONTACT_FROM = 'faeriecongress@vixencomix.art'; // must be an address on your own domain
const ALLOWED_ORIGINS = array('https://vixencomix.art', 'https://www.vixencomix.art');
const MAX_BODY_BYTES = 20000;
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;
const LIMIT_PER_VISITOR = 5;   // messages per visitor per hour
const LIMIT_ALL_VISITORS = 40; // messages per hour across the whole site
const WINDOW_SECONDS = 3600;

// ---- Helpers --------------------------------------------------------------
function respond($status, $payload)
{
    http_response_code($status);
    echo json_encode($payload);
    exit;
}

function text_length($value)
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function visitor_address()
{
    $remote = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
    // Behind a hosting proxy REMOTE_ADDR can be a private address. Only then,
    // trust the first forwarded address.
    $isPublic = filter_var($remote, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE);
    if ($isPublic === false && !empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
        $first = trim($parts[0]);
        if (filter_var($first, FILTER_VALIDATE_IP) !== false) {
            return $first;
        }
    }
    return $remote;
}

/*
 * Records one send attempt under $key and says whether the visitor is still
 * under the limit. Files hold only timestamps, are named with a hash of the key,
 * and are removed when they have nothing recent in them.
 */
function under_limit($key, $limit)
{
    $file = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'vc_contact_' . hash('sha256', $key) . '.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true; // cannot track: do not block real visitors
    }
    flock($handle, LOCK_EX);
    $raw = stream_get_contents($handle);
    $times = json_decode($raw === false ? '' : $raw, true);
    if (!is_array($times)) {
        $times = array();
    }
    $now = time();
    $recent = array();
    foreach ($times as $t) {
        if (is_int($t) && $t > $now - WINDOW_SECONDS) {
            $recent[] = $t;
        }
    }
    $allowed = count($recent) < $limit;
    if ($allowed) {
        $recent[] = $now;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($recent));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

function clean_line($value)
{
    // One line only: removes anything that could add extra email headers.
    return trim(preg_replace('/[\r\n\t]+/', ' ', $value));
}

// ---- Request checks -------------------------------------------------------
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, array('ok' => false, 'error' => 'method_not_allowed'));
}

if (!empty($_SERVER['HTTP_ORIGIN']) && !in_array($_SERVER['HTTP_ORIGIN'], ALLOWED_ORIGINS, true)) {
    respond(403, array('ok' => false, 'error' => 'forbidden'));
}

if (isset($_SERVER['CONTENT_LENGTH']) && (int) $_SERVER['CONTENT_LENGTH'] > MAX_BODY_BYTES) {
    respond(413, array('ok' => false, 'error' => 'too_large'));
}

$body = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($body === false || strlen($body) > MAX_BODY_BYTES) {
    respond(413, array('ok' => false, 'error' => 'too_large'));
}

$data = json_decode($body, true);
if (!is_array($data)) {
    respond(400, array('ok' => false, 'error' => 'bad_request'));
}

$name = isset($data['name']) && is_string($data['name']) ? trim($data['name']) : '';
$email = isset($data['email']) && is_string($data['email']) ? trim($data['email']) : '';
$message = isset($data['message']) && is_string($data['message']) ? trim($data['message']) : '';
$trap = isset($data['website']) && is_string($data['website']) ? trim($data['website']) : '';

// Hidden field that people never see: if it has text, a bot filled it in.
// Pretend it worked so the bot does not learn anything.
if ($trap !== '') {
    respond(200, array('ok' => true));
}

if ($name === '' || text_length($name) > MAX_NAME
    || $email === '' || strlen($email) > MAX_EMAIL
    || $message === '' || text_length($message) > MAX_MESSAGE) {
    respond(422, array('ok' => false, 'error' => 'invalid'));
}

if (preg_match('/[\r\n]/', $name) || preg_match('/[\r\n]/', $email)
    || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, array('ok' => false, 'error' => 'invalid'));
}

if (!under_limit('visitor:' . visitor_address(), LIMIT_PER_VISITOR)
    || !under_limit('all-visitors', LIMIT_ALL_VISITORS)) {
    respond(429, array('ok' => false, 'error' => 'rate_limited'));
}

// ---- Send -----------------------------------------------------------------
$safeName = clean_line($name);
$subjectText = 'Vixen Comix contact form: ' . $safeName;
$subject = function_exists('mb_encode_mimeheader')
    ? mb_encode_mimeheader($subjectText, 'UTF-8', 'B', "\r\n")
    : $subjectText;

$mailBody = "New message from the Vixen Comix contact form.\r\n\r\n"
    . 'Name: ' . $safeName . "\r\n"
    . 'Email: ' . $email . "\r\n"
    . 'Sent: ' . gmdate('Y-m-d H:i') . " UTC\r\n\r\n"
    . str_replace(array("\r\n", "\r", "\n"), "\r\n", $message) . "\r\n";

$headers = array(
    'From: Vixen Comix <' . CONTACT_FROM . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: vixencomix.art contact form',
);

$sent = @mail(CONTACT_TO, $subject, $mailBody, implode("\r\n", $headers), '-f' . CONTACT_FROM);

if (!$sent) {
    error_log('contact.php: mail() failed');
    respond(500, array('ok' => false, 'error' => 'send_failed'));
}

respond(200, array('ok' => true));
