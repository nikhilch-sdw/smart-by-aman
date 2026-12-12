<?php
declare(strict_types=1);

/**
 * Smart Digital Wings — Hostinger PHP Enquiry Handler
 * Processes consultation & quote form requests from contact.html.
 *
 * Hostinger Setup Tip:
 * Create an email inbox in hPanel (e.g. noreply@yourdomain.com) matching $fromEmail
 * for reliable SPF/DKIM email delivery to Gmail.
 */

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------
$toEmail = 'smartdigitalwings@gmail.com';
$host = preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['HTTP_HOST'] ?? 'smartdigitalwings.com');
$domain = preg_replace('/^www\./i', '', $host ?: 'smartdigitalwings.com');
$fromEmail = 'noreply@' . $domain;
$fromName = 'Smart Digital Wings Website';

// -----------------------------------------------------------------------------
// Response helper
// -----------------------------------------------------------------------------
function respond(bool $ok, int $statusCode, string $message, array $extra = []): void
{
    $isAjax = (
        !empty($_SERVER['HTTP_X_REQUESTED_WITH']) &&
        strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest'
    ) || (
        isset($_SERVER['HTTP_ACCEPT']) &&
        strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false
    );

    if ($isAjax) {
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=UTF-8');
        header('X-Content-Type-Options: nosniff');
        echo json_encode(array_merge([
            'ok' => $ok,
            'message' => $message,
        ], $extra), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    // Fallback redirect when submitted without JavaScript
    $status = $ok ? 'sent' : 'error';
    header('Location: contact.html?status=' . $status . '#quote-form');
    exit;
}

function clean_header_value(string $value): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', $value));
}

function clean_text(string $value, int $maxLength = 2000): string
{
    $value = trim(strip_tags($value));
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $maxLength, 'UTF-8');
    }
    return substr($value, 0, $maxLength);
}

// -----------------------------------------------------------------------------
// Method check
// -----------------------------------------------------------------------------
if (strtoupper($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(false, 405, 'Method not allowed.');
}

// -----------------------------------------------------------------------------
// Anti-spam honeypot check
// -----------------------------------------------------------------------------
$honeypot = trim((string) ($_POST['website'] ?? ''));
if ($honeypot !== '') {
    // Pretend success so bots do not retry
    respond(true, 200, 'Thank you. Your enquiry has been received.', ['mailSent' => true]);
}

// -----------------------------------------------------------------------------
// Read & validate inputs
// -----------------------------------------------------------------------------
$name = clean_text((string) ($_POST['name'] ?? ''), 120);
$phone = clean_text((string) ($_POST['phone'] ?? ''), 40);
$email = clean_header_value((string) ($_POST['email'] ?? ''));
$service = clean_text((string) ($_POST['service'] ?? 'Digital Marketing Enquiry'), 120);
$message = clean_text((string) ($_POST['message'] ?? ''), 3000);

if (strlen($name) < 2) {
    respond(false, 422, 'Please enter your full name.');
}

if (!preg_match('/^[+\d][\d\s().-]{7,20}$/', $phone)) {
    respond(false, 422, 'Please enter a valid phone or WhatsApp number.');
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 422, 'Please enter a valid email address.');
}

if ($service === '') {
    $service = 'Digital Marketing Enquiry';
}

// -----------------------------------------------------------------------------
// Compose & dispatch email via Hostinger PHP mail()
// -----------------------------------------------------------------------------
$subject = 'New Website Enquiry: ' . clean_header_value($service) . ' — ' . clean_header_value($name);

$submittedAt = gmdate('Y-m-d H:i:s') . ' UTC';
$bodyLines = [
    'You received a new website enquiry from Smart Digital Wings:',
    '------------------------------------------------------------',
    'Full Name      : ' . $name,
    'Phone/WhatsApp : ' . $phone,
    'Work Email     : ' . ($email !== '' ? $email : 'Not provided'),
    'Service        : ' . $service,
    'Submitted At   : ' . $submittedAt,
    '------------------------------------------------------------',
    'Project Details / Website URL:',
    $message !== '' ? $message : 'No additional details provided.',
    '------------------------------------------------------------',
];
$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: ' . clean_header_value($fromName) . ' <' . clean_header_value($fromEmail) . '>',
    'X-Mailer: PHP/' . phpversion(),
];

if ($email !== '') {
    $headers[] = 'Reply-To: ' . clean_header_value($name) . ' <' . $email . '>';
}

$mailSent = @mail($toEmail, $subject, $body, implode("\r\n", $headers));

if ($mailSent) {
    respond(true, 200, 'Thank you, ' . $name . '. Your enquiry for ' . $service . ' has been emailed to our team.', [
        'mailSent' => true,
    ]);
}

respond(true, 200, 'Your brief was received, though email relay is still being configured. Please also send it via WhatsApp for an instant response.', [
    'mailSent' => false,
]);
