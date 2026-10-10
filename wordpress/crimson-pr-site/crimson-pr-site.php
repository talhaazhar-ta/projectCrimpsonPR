<?php
/**
 * Plugin Name: Crimson PR Site
 * Description: Shows the new Crimson PR website in place of the theme, keeps old links working, and emails the enquiry and newsletter forms. Turn it on for visitors under Settings → Crimson PR Site.
 * Version: 1.0.0
 * Requires PHP: 7.4
 * Author: The Crimson PR
 *
 * The website itself is the folder `site/` (a static export of the Next.js app in crimson-pr-web)
 * and `data.json` (redirects and form options). Both are written by `npm run build:wordpress`.
 */

if (!defined('ABSPATH')) {
	exit;
}

define('CRIMSON_PR_DIR', __DIR__);
define('CRIMSON_PR_DEFAULT_TO', 'hello@thecrimsonpr.com, admin@thecrimsonpr.com');

/* ---------------------------------------------------------------------------------------------
 * Serving the site
 * ------------------------------------------------------------------------------------------ */

function crimson_pr_is_live() {
	return (bool) get_option('crimson_pr_live');
}

/** Redirects and form options written by the build. */
function crimson_pr_data() {
	static $data = null;
	if ($data === null) {
		$raw  = @file_get_contents(CRIMSON_PR_DIR . '/data.json');
		$data = $raw ? json_decode($raw, true) : array();
		if (!is_array($data)) {
			$data = array();
		}
	}
	return $data;
}

/**
 * The path of a front-end page request, or null when WordPress should handle the request itself
 * (admin, login, REST API, cron, form posts, and anything with ?oldsite=1).
 */
function crimson_pr_request_path() {
	if (PHP_SAPI === 'cli' || (defined('WP_CLI') && WP_CLI)) {
		return null;
	}
	$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : 'GET';
	if ($method !== 'GET' && $method !== 'HEAD') {
		return null;
	}
	// ?oldsite=1 is the way back to WordPress's own pages, e.g. a login page moved by another plugin.
	if (isset($_GET['oldsite']) || isset($_GET['rest_route'])) {
		return null;
	}
	// WordPress and page-builder previews of the old pages (e.g. the Elementor editor) keep working.
	foreach (array('preview', 'p', 'page_id', 'elementor-preview', 'elementor_library', 'customize_changeset_uuid') as $key) {
		if (isset($_GET[$key])) {
			return null;
		}
	}
	$uri  = isset($_SERVER['REQUEST_URI']) ? (string) $_SERVER['REQUEST_URI'] : '/';
	$cut  = strpos($uri, '?');
	$path = rawurldecode($cut === false ? $uri : substr($uri, 0, $cut));

	// WordPress installed in a sub-folder.
	$base = rtrim((string) parse_url(home_url(), PHP_URL_PATH), '/');
	if ($base !== '') {
		if ($path !== $base && strpos($path, $base . '/') !== 0) {
			return null;
		}
		$path = substr($path, strlen($base));
	}
	if ($path === '' || $path[0] !== '/') {
		$path = '/' . $path;
	}
	if (strpos($path, "\0") !== false || strpos($path, '\\') !== false || strpos($path, '..') !== false) {
		return null;
	}
	// WordPress's own URLs (wp-admin, wp-login.php, wp-json, wp-content, wp-cron.php ...), any PHP file, dot folders.
	// Not its sitemap of the old pages: /sitemap.xml of the new site replaces it.
	if (preg_match('#^/wp-sitemap[^/]*.x[ms]l$#i', $path)) {
		return $path;
	}
	if (preg_match('#^/(wp-[^/]*|\.[^/]*)(/|$)#i', $path) || preg_match('#\.php$#i', $path)) {
		return null;
	}
	return $path;
}

/** The file in site/ for a clean path ("/about" → site/about.html), or null. */
function crimson_pr_find_file($path) {
	$root = realpath(CRIMSON_PR_DIR . '/site');
	if (!$root) {
		return null;
	}
	$rel = trim($path, '/');
	// The export's own page files are reached by their clean URL only.
	if (preg_match('#(^|/)(index|404|_not-found)$#', $rel) || preg_match('#\.html$#i', $rel)) {
		return null;
	}
	$candidates = $rel === '' ? array('index.html') : array($rel . '.html', $rel);
	foreach ($candidates as $candidate) {
		$full = realpath($root . '/' . $candidate);
		if ($full && is_file($full) && strpos($full, $root . DIRECTORY_SEPARATOR) === 0) {
			return $full;
		}
	}
	return null;
}

function crimson_pr_redirect($to) {
	$query = isset($_SERVER['QUERY_STRING']) ? (string) $_SERVER['QUERY_STRING'] : '';
	if ($query !== '') {
		$hash = strpos($to, '#');
		$to   = $hash === false ? $to . '?' . $query : substr($to, 0, $hash) . '?' . $query . substr($to, $hash);
	}
	header('Location: ' . home_url($to), true, 301);
	header('Cache-Control: no-cache');
	exit;
}

function crimson_pr_send_file($file, $status) {
	static $types = array(
		'html' => 'text/html; charset=UTF-8', 'css' => 'text/css; charset=UTF-8', 'js' => 'text/javascript; charset=UTF-8',
		'json' => 'application/json; charset=UTF-8', 'txt' => 'text/plain; charset=UTF-8', 'xml' => 'application/xml; charset=UTF-8',
		'webmanifest' => 'application/manifest+json; charset=UTF-8', 'map' => 'application/json; charset=UTF-8',
		'svg' => 'image/svg+xml', 'png' => 'image/png', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'gif' => 'image/gif',
		'webp' => 'image/webp', 'avif' => 'image/avif', 'ico' => 'image/x-icon',
		'woff' => 'font/woff', 'woff2' => 'font/woff2', 'ttf' => 'font/ttf', 'otf' => 'font/otf', 'eot' => 'application/vnd.ms-fontobject',
		'mp4' => 'video/mp4', 'webm' => 'video/webm', 'pdf' => 'application/pdf',
	);
	$ext  = strtolower(pathinfo($file, PATHINFO_EXTENSION));
	$type = isset($types[$ext]) ? $types[$ext] : 'application/octet-stream';
	$etag = '"' . dechex((int) filemtime($file)) . '-' . dechex((int) filesize($file)) . '"';

	if ($ext === 'html') {
		// Pages are always checked for a newer version, and page-cache plugins must not store them.
		if (!defined('DONOTCACHEPAGE')) {
			define('DONOTCACHEPAGE', true);
		}
		$cache = 'no-cache';
	} elseif (strpos($file, DIRECTORY_SEPARATOR . '_next' . DIRECTORY_SEPARATOR . 'static' . DIRECTORY_SEPARATOR) !== false) {
		$cache = 'public, max-age=31536000, immutable';
	} elseif (in_array($ext, array('txt', 'xml', 'webmanifest'), true)) {
		$cache = 'public, max-age=300';
	} else {
		$cache = 'public, max-age=86400';
	}

	// Some hosts add an output buffer that cannot be removed, so stop at the first one that stays.
	while (ob_get_level() > 0 && @ob_end_clean()) {
		continue;
	}
	header('Content-Type: ' . $type);
	header('X-Content-Type-Options: nosniff');
	header('Cache-Control: ' . ($status === 200 ? $cache : 'no-cache'));
	header('ETag: ' . $etag);
	$seen = isset($_SERVER['HTTP_IF_NONE_MATCH']) ? trim((string) $_SERVER['HTTP_IF_NONE_MATCH']) : '';
	if ($status === 200 && $seen === $etag) {
		status_header(304);
		exit;
	}
	status_header($status);
	if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'HEAD') {
		readfile($file);
	}
	exit;
}

/** Answers a front-end request with the new site. Returns only when the request belongs to WordPress. */
function crimson_pr_serve() {
	$path = crimson_pr_request_path();
	if ($path === null || !is_file(CRIMSON_PR_DIR . '/site/index.html')) {
		return;
	}
	$clean = $path === '/' ? '/' : rtrim($path, '/');

	$data = crimson_pr_data();
	if (!empty($data['redirects'])) {
		foreach ($data['redirects'] as $rule) {
			if (preg_match($rule['pattern'], $clean, $m)) {
				$to = preg_replace_callback('/\$(\d)/', function ($d) use ($m) {
					return isset($m[(int) $d[1]]) ? rawurlencode($m[(int) $d[1]]) : '';
				}, $rule['to']);
				crimson_pr_redirect($to);
			}
		}
	}

	$file = crimson_pr_find_file($clean);
	if ($file) {
		// One address per page: /about/ → /about.
		if ($clean !== $path && strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'html') {
			crimson_pr_redirect($clean);
		}
		crimson_pr_send_file($file, 200);
	}
	if (preg_match('#^(.+)\.html$#i', $clean, $m) && crimson_pr_find_file($m[1])) {
		crimson_pr_redirect($m[1]);
	}
	crimson_pr_send_file(CRIMSON_PR_DIR . '/site/404.html', 404);
}

if (crimson_pr_is_live()) {
	// Live: answer straight away, before the theme and the other plugins load.
	crimson_pr_serve();
} else {
	// Preview: only logged-in administrators see the new site. Everyone else gets the old one.
	add_action('init', function () {
		if (current_user_can('manage_options')) {
			crimson_pr_serve();
		}
	}, 0);
}

/* ---------------------------------------------------------------------------------------------
 * Forms: POST /wp-json/crimson/v1/contact and /subscribe
 * The rules mirror crimson-pr-web/src/lib/contact-schema.ts. Change both together.
 * ------------------------------------------------------------------------------------------ */

const CRIMSON_PR_LIMITS = array(
	'name' => 100, 'email' => 254, 'phone' => 24, 'company' => 120,
	'website' => 200, 'country' => 80, 'industry' => 80, 'message' => 1000,
);
// No whitespace, quotes, commas, angle brackets or parentheses: keeps the address safe to use as a mail header.
const CRIMSON_PR_EMAIL   = '/^[^\s@"<>,;:()\[\]\\\\]+@[^\s@"<>,;:()\[\]\\\\]+\.[^\s@"<>,;:()\[\]\\\\]{2,}$/u';
const CRIMSON_PR_PHONE   = '/^[+\d\s().-]+$/';
const CRIMSON_PR_WEBSITE = '/^(https?:\/\/)?[^\s\/<>"\']+\.[^\s\/<>"\']{2,}(\/[^\s<>"\']*)?$/iu';

add_action('rest_api_init', function () {
	foreach (array('contact' => 'crimson_pr_contact', 'subscribe' => 'crimson_pr_subscribe') as $route => $callback) {
		register_rest_route('crimson/v1', '/' . $route, array(
			'methods'             => 'POST',
			'callback'            => $callback,
			'permission_callback' => '__return_true',
		));
	}
});

function crimson_pr_len($s) {
	return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
}

function crimson_pr_one_line($s) {
	return trim(preg_replace('/[\r\n]+/', ' ', (string) $s));
}

function crimson_pr_fail($status, $body) {
	return new WP_REST_Response(array_merge(array('ok' => false), $body), $status);
}

function crimson_pr_valid_email($email) {
	return crimson_pr_len($email) <= CRIMSON_PR_LIMITS['email'] && preg_match(CRIMSON_PR_EMAIL, $email) === 1;
}

/** JSON object from the request, or null if it is missing, malformed or larger than $max bytes. */
function crimson_pr_body(WP_REST_Request $request, $max) {
	$raw = (string) $request->get_body();
	if (strlen($raw) > $max * 4) {
		return null;
	}
	$body = json_decode($raw, true);
	// A JSON list is not an object.
	if (!is_array($body) || ($body !== array() && array_keys($body) === range(0, count($body) - 1))) {
		return null;
	}
	return $body;
}

/** True when this visitor has already sent $max messages of this kind in the last $window seconds. */
function crimson_pr_rate_limited($kind, $max, $window) {
	$ip   = isset($_SERVER['REMOTE_ADDR']) ? (string) $_SERVER['REMOTE_ADDR'] : 'unknown';
	$key  = 'crimson_pr_rl_' . md5($kind . '|' . $ip);
	$now  = time();
	$hits = get_transient($key);
	$hits = is_array($hits) ? array_values(array_filter($hits, function ($t) use ($now, $window) {
		return $now - (int) $t < $window;
	})) : array();
	if (count($hits) >= $max) {
		return true;
	}
	$hits[] = $now;
	set_transient($key, $hits, $window);
	return false;
}

function crimson_pr_recipients() {
	$list = array_filter(array_map('trim', explode(',', (string) get_option('crimson_pr_to', CRIMSON_PR_DEFAULT_TO))), 'is_email');
	return $list ? array_values($list) : array_map('trim', explode(',', CRIMSON_PR_DEFAULT_TO));
}

function crimson_pr_validate_contact($v, $service_ids) {
	$errors = array();
	$name   = trim($v['name']);
	if ($name === '') {
		$errors['name'] = 'Please enter your name.';
	} elseif (crimson_pr_len($name) > CRIMSON_PR_LIMITS['name']) {
		$errors['name'] = 'Please keep your name under ' . CRIMSON_PR_LIMITS['name'] . ' characters.';
	}

	$email = trim($v['email']);
	if ($email === '') {
		$errors['email'] = 'Please enter your email address.';
	} elseif (!crimson_pr_valid_email($email)) {
		$errors['email'] = 'Please enter a valid email address.';
	}

	// Optional, but checked when given.
	$phone  = trim($v['phone']);
	$digits = strlen(preg_replace('/\D/', '', $phone));
	if ($phone !== '' && (!preg_match(CRIMSON_PR_PHONE, $phone) || $digits < 7 || $digits > 15 || crimson_pr_len($phone) > CRIMSON_PR_LIMITS['phone'])) {
		$errors['phone'] = 'Please enter a valid phone number, including the country code.';
	}

	$website = trim($v['website']);
	if ($website !== '' && (crimson_pr_len($website) > CRIMSON_PR_LIMITS['website'] || !preg_match(CRIMSON_PR_WEBSITE, $website))) {
		$errors['website'] = 'Please enter a valid website address.';
	}

	foreach (array('company', 'country', 'industry') as $k) {
		if (crimson_pr_len(trim($v[$k])) > CRIMSON_PR_LIMITS[$k]) {
			$errors[$k] = 'Please keep this under ' . CRIMSON_PR_LIMITS[$k] . ' characters.';
		}
	}

	if (!$v['services']) {
		$errors['services'] = 'Choose at least one option.';
	} elseif (array_diff($v['services'], $service_ids)) {
		$errors['services'] = 'Please choose from the listed options.';
	}

	if (crimson_pr_len($v['message']) > CRIMSON_PR_LIMITS['message']) {
		$errors['message'] = 'Please keep your message under ' . CRIMSON_PR_LIMITS['message'] . ' characters.';
	}
	return $errors;
}

function crimson_pr_contact(WP_REST_Request $request) {
	$body = crimson_pr_body($request, 8000);
	if ($body === null) {
		return crimson_pr_fail(400, array('message' => 'Invalid request.'));
	}
	$str = function ($key) use ($body) {
		return isset($body[$key]) && is_string($body[$key]) ? $body[$key] : '';
	};

	// Honeypot filled: pretend it worked so the bot moves on.
	if ($str('fax') !== '') {
		return new WP_REST_Response(array('ok' => true), 200);
	}

	$input = array('services' => array());
	foreach (array_keys(CRIMSON_PR_LIMITS) as $k) {
		$input[$k] = $str($k);
	}
	$input['budget'] = $str('budget');
	if (isset($body['services']) && is_array($body['services'])) {
		$input['services'] = array_slice(array_values(array_filter($body['services'], 'is_string')), 0, 12);
	}

	$data     = crimson_pr_data();
	$services = isset($data['services']) && is_array($data['services']) ? $data['services'] : array();
	$budgets  = isset($data['budgets']) && is_array($data['budgets']) ? $data['budgets'] : array();
	$labels   = array();
	foreach ($services as $s) {
		$labels[$s['id']] = $s['label'];
	}

	$errors = crimson_pr_validate_contact($input, array_keys($labels));
	if ($errors) {
		return crimson_pr_fail(422, array('errors' => $errors));
	}

	// Too fast to be typed. Say so instead of faking success, so a real person with a
	// restored draft or autofill who clicks straight away doesn't lose their message.
	if (isset($body['elapsed']) && (is_int($body['elapsed']) || is_float($body['elapsed'])) && $body['elapsed'] < 2500) {
		return crimson_pr_fail(400, array('message' => 'That was very quick. Please check your details and press send again.'));
	}
	if (crimson_pr_rate_limited('contact', 5, 10 * MINUTE_IN_SECONDS)) {
		return crimson_pr_fail(429, array('message' => 'Too many messages. Please try again in a few minutes or email us directly.'));
	}

	$name    = crimson_pr_one_line($input['name']);
	$email   = crimson_pr_one_line($input['email']);
	$message = trim($input['message']);
	$chosen  = array();
	foreach ($input['services'] as $id) {
		$chosen[] = $labels[$id];
	}
	$rows = array(
		'Name'            => $name,
		'Email'           => $email,
		'Company'         => crimson_pr_one_line($input['company']),
		'Website'         => crimson_pr_one_line($input['website']),
		'Country'         => crimson_pr_one_line($input['country']),
		'Industry'        => crimson_pr_one_line($input['industry']),
		'Phone'           => crimson_pr_one_line($input['phone']),
		'Needs help with' => implode(', ', $chosen),
		'Budget range'    => in_array($input['budget'], $budgets, true) ? $input['budget'] : '',
	);

	// Every value is escaped and shown as text; only the email becomes a link.
	$html = '<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:15px">';
	foreach ($rows as $label => $value) {
		$cell  = $label === 'Email' ? '<a href="mailto:' . esc_attr($value) . '">' . esc_html($value) . '</a>' : esc_html($value !== '' ? $value : 'Not given');
		$html .= '<tr><td><b>' . $label . '</b></td><td>' . $cell . '</td></tr>';
	}
	$html .= '</table><p style="font-family:Arial,sans-serif;font-size:15px;white-space:pre-wrap">' . esc_html($message !== '' ? $message : '(no message)') . '</p>';

	$subject  = crimson_pr_one_line('New enquiry: ' . implode(', ', $chosen) . ' (' . $name . ')');
	$subject  = function_exists('mb_substr') ? mb_substr($subject, 0, 200, 'UTF-8') : substr($subject, 0, 200);
	$reply_to = trim(preg_replace('/["<>,;:\\\\]/', '', $name));
	$headers  = array('Content-Type: text/html; charset=UTF-8', 'Reply-To: ' . ($reply_to !== '' ? '"' . $reply_to . '" <' . $email . '>' : $email));

	if (!wp_mail(crimson_pr_recipients(), $subject, $html, $headers)) {
		return crimson_pr_fail(502, array('message' => "We couldn't send your message. Please try again or email us directly."));
	}
	return new WP_REST_Response(array('ok' => true), 200);
}

// There is no newsletter provider yet, so a signup is emailed to the team.
function crimson_pr_subscribe(WP_REST_Request $request) {
	$body = crimson_pr_body($request, 1000);
	if ($body === null) {
		return crimson_pr_fail(400, array('message' => 'Invalid request.'));
	}
	// Honeypot filled: pretend it worked so the bot moves on.
	if (isset($body['company']) && is_string($body['company']) && $body['company'] !== '') {
		return new WP_REST_Response(array('ok' => true), 200);
	}
	$email = isset($body['email']) && is_string($body['email']) ? trim($body['email']) : '';
	if (!crimson_pr_valid_email($email)) {
		return crimson_pr_fail(422, array('message' => 'Please enter a valid email address.'));
	}
	if (crimson_pr_rate_limited('subscribe', 5, 10 * MINUTE_IN_SECONDS)) {
		return crimson_pr_fail(429, array('message' => 'Too many attempts. Please try again in a few minutes.'));
	}

	$html = '<p style="font-family:Arial,sans-serif;font-size:15px">Please add <b>' . esc_html($email) . '</b> to The Crimson brief.</p>';
	if (!wp_mail(crimson_pr_recipients(), 'New newsletter signup: ' . $email, $html, array('Content-Type: text/html; charset=UTF-8'))) {
		return crimson_pr_fail(502, array('message' => "We couldn't complete your subscription. Please try again."));
	}
	return new WP_REST_Response(array('ok' => true), 200);
}

/* ---------------------------------------------------------------------------------------------
 * Settings → Crimson PR Site
 * ------------------------------------------------------------------------------------------ */

add_action('admin_init', function () {
	register_setting('crimson_pr', 'crimson_pr_live', array(
		'type'              => 'boolean',
		'default'           => false,
		'sanitize_callback' => function ($value) {
			return $value ? 1 : 0;
		},
	));
	register_setting('crimson_pr', 'crimson_pr_to', array(
		'type'              => 'string',
		'default'           => CRIMSON_PR_DEFAULT_TO,
		'sanitize_callback' => function ($value) {
			$list = array_filter(array_map('trim', explode(',', (string) $value)), 'is_email');
			return $list ? implode(', ', $list) : CRIMSON_PR_DEFAULT_TO;
		},
	));
});

add_action('admin_menu', function () {
	add_options_page('Crimson PR Site', 'Crimson PR Site', 'manage_options', 'crimson-pr-site', 'crimson_pr_settings_page');
});

add_filter('plugin_action_links_' . plugin_basename(__FILE__), function ($links) {
	array_unshift($links, '<a href="' . esc_url(admin_url('options-general.php?page=crimson-pr-site')) . '">Settings</a>');
	return $links;
});

function crimson_pr_settings_page() {
	$live  = crimson_pr_is_live();
	$built = is_file(CRIMSON_PR_DIR . '/site/index.html');
	?>
	<div class="wrap">
		<h1>Crimson PR Site</h1>
		<?php if (!$built) : ?>
			<div class="notice notice-error"><p>The website files are missing from this plugin, so the old site stays in place. Upload the plugin zip made by <code>npm run build:wordpress</code>.</p></div>
		<?php endif; ?>
		<p>
			<strong>Now:</strong>
			<?php echo $live ? 'every visitor sees the new site.' : 'only logged-in administrators see the new site. Visitors still see the old one.'; ?>
		</p>
		<form method="post" action="options.php">
			<?php settings_fields('crimson_pr'); ?>
			<table class="form-table" role="presentation">
				<tr>
					<th scope="row">New site</th>
					<td>
						<label>
							<input type="checkbox" name="crimson_pr_live" value="1" <?php checked($live); ?>>
							Show the new site to all visitors
						</label>
						<p class="description">Untick to bring the old site back. Deactivating the plugin does the same.</p>
					</td>
				</tr>
				<tr>
					<th scope="row"><label for="crimson_pr_to">Send form messages to</label></th>
					<td>
						<input type="text" class="regular-text" id="crimson_pr_to" name="crimson_pr_to" value="<?php echo esc_attr(get_option('crimson_pr_to', CRIMSON_PR_DEFAULT_TO)); ?>">
						<p class="description">One or more email addresses, separated by commas.</p>
					</td>
				</tr>
			</table>
			<?php submit_button(); ?>
		</form>
		<p>To open a WordPress page while the new site is on, add <code>?oldsite=1</code> to its address. The dashboard and login page are never affected.</p>
	</div>
	<?php
}

/** Page caches would keep showing the other site after the switch, so empty the common ones. */
function crimson_pr_purge_caches() {
	wp_cache_flush();
	do_action('litespeed_purge_all');
	if (function_exists('rocket_clean_domain')) {
		rocket_clean_domain();
	}
	if (function_exists('w3tc_flush_all')) {
		w3tc_flush_all();
	}
	if (function_exists('wp_cache_clear_cache')) {
		wp_cache_clear_cache();
	}
	if (function_exists('sg_cachepress_purge_cache')) {
		sg_cachepress_purge_cache();
	}
}
add_action('add_option_crimson_pr_live', 'crimson_pr_purge_caches');
add_action('update_option_crimson_pr_live', 'crimson_pr_purge_caches');
register_deactivation_hook(__FILE__, 'crimson_pr_purge_caches');

function crimson_pr_uninstall() {
	delete_option('crimson_pr_live');
	delete_option('crimson_pr_to');
}
register_uninstall_hook(__FILE__, 'crimson_pr_uninstall');
