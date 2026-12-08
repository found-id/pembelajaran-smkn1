<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, X-Admin-Token, Authorization');
    http_response_code(204);
    exit;
}

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function loadEnvConfig(): ?array {
    $candidates = [];
    $home = getenv('HOME');
    if ($home) {
        $candidates[] = rtrim($home, '/') . '/.ototools-env.php';
    }
    if (!empty($_SERVER['DOCUMENT_ROOT'])) {
        $candidates[] = dirname($_SERVER['DOCUMENT_ROOT'], 2) . '/.ototools-env.php';
        $candidates[] = dirname($_SERVER['DOCUMENT_ROOT'], 1) . '/.ototools-env.php';
    }
    $candidates[] = '/home/foundsho/.ototools-env.php';

    foreach ($candidates as $path) {
        if (is_file($path) && is_readable($path)) {
            $cfg = require $path;
            if (is_array($cfg) && !empty($cfg['db_name'])) {
                return $cfg;
            }
        }
    }
    return null;
}

$env = loadEnvConfig();
if (!$env) {
    respond(503, ['ok' => false, 'connected' => false, 'error' => 'SQL environment not configured']);
}

try {
    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=utf8mb4',
        $env['db_host'] ?? '127.0.0.1',
        $env['db_name']
    );
    $pdo = new PDO($dsn, $env['db_user'], $env['db_pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (Throwable $e) {
    respond(500, ['ok' => false, 'connected' => false, 'error' => 'Database connection failed']);
}

function ensureSchema(PDO $pdo): void {
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS categories (
            id VARCHAR(80) PRIMARY KEY,
            code VARCHAR(32) NOT NULL,
            name VARCHAR(160) NOT NULL,
            english_name VARCHAR(160) DEFAULT '',
            description TEXT,
            icon VARCHAR(64) DEFAULT 'Wrench',
            color VARCHAR(32) DEFAULT '#2563EB',
            badge_tone VARCHAR(64) DEFAULT 'badge-info',
            slug VARCHAR(100) NOT NULL,
            sort_order INT DEFAULT 0,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

        CREATE TABLE IF NOT EXISTS tools (
            id VARCHAR(100) PRIMARY KEY,
            name VARCHAR(200) NOT NULL,
            category VARCHAR(80) NOT NULL,
            image MEDIUMTEXT,
            image_config LONGTEXT,
            short_description TEXT NOT NULL,
            tool_function TEXT,
            description LONGTEXT,
            advantages LONGTEXT,
            disadvantages LONGTEXT,
            working_principle LONGTEXT,
            usage_instructions LONGTEXT,
            maintenance LONGTEXT,
            safety_tips LONGTEXT,
            common_mistakes LONGTEXT,
            interesting_facts LONGTEXT,
            youtube_video_id VARCHAR(64) DEFAULT '',
            related_tools LONGTEXT,
            quiz_questions LONGTEXT,
            is_deleted TINYINT(1) DEFAULT 0,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

        CREATE TABLE IF NOT EXISTS app_cms_config (
            config_key VARCHAR(80) PRIMARY KEY,
            payload LONGTEXT NOT NULL,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

        CREATE TABLE IF NOT EXISTS exam_attempts (
            id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            student_name VARCHAR(160) NOT NULL,
            student_class VARCHAR(80) DEFAULT '',
            student_nis VARCHAR(64) DEFAULT '',
            exam_mode VARCHAR(16) NOT NULL,
            score INT NOT NULL,
            total_questions INT NOT NULL,
            percentage INT NOT NULL,
            grade VARCHAR(8) NOT NULL,
            answers LONGTEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

        CREATE TABLE IF NOT EXISTS teachers (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            full_name VARCHAR(160) NOT NULL,
            email VARCHAR(190) NOT NULL UNIQUE,
            password_hash VARCHAR(255) NOT NULL,
            api_token VARCHAR(128) DEFAULT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

        CREATE TABLE IF NOT EXISTS live_sessions (
            session_key VARCHAR(120) PRIMARY KEY,
            student_name VARCHAR(160) NOT NULL,
            student_class VARCHAR(80) DEFAULT '',
            student_nis VARCHAR(64) DEFAULT '',
            exam_mode VARCHAR(16) NOT NULL,
            current_index INT DEFAULT 0,
            answered_count INT DEFAULT 0,
            total_questions INT DEFAULT 1,
            current_score INT DEFAULT 0,
            percentage INT DEFAULT 0,
            status VARCHAR(24) DEFAULT 'in_progress',
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
}

ensureSchema($pdo);

function getProvidedToken(): string {
    if (!empty($_SERVER['HTTP_X_ADMIN_TOKEN'])) {
        return trim((string) $_SERVER['HTTP_X_ADMIN_TOKEN']);
    }
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if (preg_match('/^Bearer\s+(.+)$/i', (string) $auth, $m)) {
        return trim($m[1]);
    }
    return '';
}

function verifyAdminAccess(PDO $pdo, array $env): array {
    $token = getProvidedToken();
    $master = trim((string) ($env['admin_token'] ?? ''));

    if ($token === '' || $master === '') {
        respond(401, ['ok' => false, 'error' => 'Token Admin Guru diperlukan untuk menyimpan ke Database SQL.']);
    }

    if (hash_equals($master, $token)) {
        return ['role' => 'master_token', 'name' => 'Guru / Administrator'];
    }

    $stmt = $pdo->prepare('SELECT id, full_name, email FROM teachers WHERE api_token = ? LIMIT 1');
    $stmt->execute([$token]);
    $teacher = $stmt->fetch();
    if ($teacher) {
        return ['role' => 'teacher', 'name' => $teacher['full_name'], 'email' => $teacher['email']];
    }

    respond(401, ['ok' => false, 'error' => 'Token Admin tidak valid atau sesi kedaluwarsa.']);
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function decodeJsonCol(?string $val, $fallback = []) {
    if ($val === null || $val === '') return $fallback;
    $d = json_decode($val, true);
    return $d !== null ? $d : $fallback;
}

function persistDataUrlIfNeeded(string $imageVal, string $toolId): string {
    if (!str_starts_with($imageVal, 'data:image/')) {
        return $imageVal;
    }
    if (!preg_match('#^data:image/(png|jpe?g|webp);base64,(.+)$#i', $imageVal, $m)) {
        return $imageVal;
    }
    $ext = strtolower($m[1]) === 'jpeg' ? 'jpg' : strtolower($m[1]);
    $bin = base64_decode($m[2], true);
    if ($bin === false || strlen($bin) > 6 * 1024 * 1024) {
        return $imageVal;
    }
    $uploadDir = __DIR__ . '/uploads';
    if (!is_dir($uploadDir)) {
        @mkdir($uploadDir, 0775, true);
    }
    $safeId = preg_replace('/[^a-zA-Z0-9_-]/', '-', $toolId) ?: 'tool';
    $filename = sprintf('%s-%s.%s', $safeId, substr(sha1($bin), 0, 10), $ext);
    $dest = $uploadDir . '/' . $filename;
    if (@file_put_contents($dest, $bin) !== false) {
        return '/uploads/' . $filename;
    }
    return $imageVal;
}

function upsertCategoryRow(PDO $pdo, array $cat, int $sortOrder = 0): void {
    $stmt = $pdo->prepare("
        INSERT INTO categories (id, code, name, english_name, description, icon, color, badge_tone, slug, sort_order)
        VALUES (:id, :code, :name, :english_name, :description, :icon, :color, :badge_tone, :slug, :sort_order)
        ON DUPLICATE KEY UPDATE
            code = VALUES(code),
            name = VALUES(name),
            english_name = VALUES(english_name),
            description = VALUES(description),
            icon = VALUES(icon),
            color = VALUES(color),
            badge_tone = VALUES(badge_tone),
            slug = VALUES(slug),
            sort_order = VALUES(sort_order)
    ");
    $id = (string) ($cat['id'] ?? '');
    if ($id === '') return;
    $stmt->execute([
        ':id' => $id,
        ':code' => (string) ($cat['code'] ?? 'CAT'),
        ':name' => (string) ($cat['name'] ?? $id),
        ':english_name' => (string) ($cat['englishName'] ?? $cat['english_name'] ?? ''),
        ':description' => (string) ($cat['description'] ?? ''),
        ':icon' => (string) ($cat['icon'] ?? 'Wrench'),
        ':color' => (string) ($cat['color'] ?? '#2563EB'),
        ':badge_tone' => (string) ($cat['badgeTone'] ?? $cat['badge_tone'] ?? 'badge-info'),
        ':slug' => (string) ($cat['slug'] ?? $id),
        ':sort_order' => (int) ($cat['sort_order'] ?? $sortOrder),
    ]);
}

function upsertToolRow(PDO $pdo, array $tool, bool $isDeleted = false): void {
    $id = (string) ($tool['id'] ?? '');
    if ($id === '') return;
    $img = persistDataUrlIfNeeded((string) ($tool['image'] ?? ''), $id);
    $stmt = $pdo->prepare("
        INSERT INTO tools (
            id, name, category, image, image_config, short_description, tool_function, description,
            advantages, disadvantages, working_principle, usage_instructions, maintenance,
            safety_tips, common_mistakes, interesting_facts, youtube_video_id, related_tools, quiz_questions, is_deleted
        ) VALUES (
            :id, :name, :category, :image, :image_config, :short_description, :tool_function, :description,
            :advantages, :disadvantages, :working_principle, :usage_instructions, :maintenance,
            :safety_tips, :common_mistakes, :interesting_facts, :youtube_video_id, :related_tools, :quiz_questions, :is_deleted
        )
        ON DUPLICATE KEY UPDATE
            name = VALUES(name),
            category = VALUES(category),
            image = VALUES(image),
            image_config = VALUES(image_config),
            short_description = VALUES(short_description),
            tool_function = VALUES(tool_function),
            description = VALUES(description),
            advantages = VALUES(advantages),
            disadvantages = VALUES(disadvantages),
            working_principle = VALUES(working_principle),
            usage_instructions = VALUES(usage_instructions),
            maintenance = VALUES(maintenance),
            safety_tips = VALUES(safety_tips),
            common_mistakes = VALUES(common_mistakes),
            interesting_facts = VALUES(interesting_facts),
            youtube_video_id = VALUES(youtube_video_id),
            related_tools = VALUES(related_tools),
            quiz_questions = VALUES(quiz_questions),
            is_deleted = VALUES(is_deleted)
    ");
    $stmt->execute([
        ':id' => $id,
        ':name' => (string) ($tool['name'] ?? $id),
        ':category' => (string) ($tool['category'] ?? 'hand-tool'),
        ':image' => $img,
        ':image_config' => json_encode($tool['imageConfig'] ?? $tool['image_config'] ?? new stdClass(), JSON_UNESCAPED_UNICODE),
        ':short_description' => (string) ($tool['shortDescription'] ?? $tool['short_description'] ?? ''),
        ':tool_function' => (string) ($tool['function'] ?? $tool['tool_function'] ?? ''),
        ':description' => (string) ($tool['description'] ?? ''),
        ':advantages' => json_encode($tool['advantages'] ?? [], JSON_UNESCAPED_UNICODE),
        ':disadvantages' => json_encode($tool['disadvantages'] ?? [], JSON_UNESCAPED_UNICODE),
        ':working_principle' => (string) ($tool['workingPrinciple'] ?? $tool['working_principle'] ?? ''),
        ':usage_instructions' => json_encode($tool['usageInstructions'] ?? $tool['usage_instructions'] ?? [], JSON_UNESCAPED_UNICODE),
        ':maintenance' => json_encode($tool['maintenance'] ?? [], JSON_UNESCAPED_UNICODE),
        ':safety_tips' => json_encode($tool['safetyTips'] ?? $tool['safety_tips'] ?? [], JSON_UNESCAPED_UNICODE),
        ':common_mistakes' => json_encode($tool['commonMistakes'] ?? $tool['common_mistakes'] ?? [], JSON_UNESCAPED_UNICODE),
        ':interesting_facts' => json_encode($tool['interestingFacts'] ?? $tool['interesting_facts'] ?? [], JSON_UNESCAPED_UNICODE),
        ':youtube_video_id' => (string) ($tool['youtubeVideoId'] ?? $tool['youtube_video_id'] ?? ''),
        ':related_tools' => json_encode($tool['relatedTools'] ?? $tool['related_tools'] ?? [], JSON_UNESCAPED_UNICODE),
        ':quiz_questions' => json_encode($tool['quizQuestions'] ?? $tool['quiz_questions'] ?? [], JSON_UNESCAPED_UNICODE),
        ':is_deleted' => $isDeleted ? 1 : (!empty($tool['is_deleted']) ? 1 : 0),
    ]);
}

function upsertConfigRow(PDO $pdo, string $key, $payload): void {
    if ($key === '') return;
    $stmt = $pdo->prepare("
        INSERT INTO app_cms_config (config_key, payload)
        VALUES (:k, :p)
        ON DUPLICATE KEY UPDATE payload = VALUES(payload)
    ");
    $stmt->execute([
        ':k' => $key,
        ':p' => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
    ]);
}

$action = (string) ($_GET['action'] ?? 'bootstrap');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// ==================== PUBLIC READ: BOOTSTRAP ====================
if ($action === 'bootstrap' && $method === 'GET') {
    $catRows = $pdo->query('SELECT * FROM categories ORDER BY sort_order ASC, id ASC')->fetchAll();
    $categories = array_map(fn($r) => [
        'id' => $r['id'],
        'code' => $r['code'],
        'name' => $r['name'],
        'englishName' => $r['english_name'] ?? '',
        'description' => $r['description'] ?? '',
        'icon' => $r['icon'] ?: 'Wrench',
        'color' => $r['color'] ?: '#2563EB',
        'badgeTone' => $r['badge_tone'] ?: 'badge-info',
        'slug' => $r['slug'] ?: $r['id'],
    ], $catRows);

    $toolRows = $pdo->query('SELECT * FROM tools')->fetchAll();
    $tools = [];
    $deletedToolIds = [];
    foreach ($toolRows as $r) {
        if ((int) $r['is_deleted'] === 1) {
            $deletedToolIds[] = $r['id'];
            continue;
        }
        $tools[] = [
            'id' => $r['id'],
            'name' => $r['name'],
            'category' => $r['category'],
            'image' => $r['image'] ?? '',
            'imageConfig' => decodeJsonCol($r['image_config'], null),
            'shortDescription' => $r['short_description'] ?? '',
            'function' => $r['tool_function'] ?? '',
            'description' => $r['description'] ?? '',
            'advantages' => decodeJsonCol($r['advantages'], []),
            'disadvantages' => decodeJsonCol($r['disadvantages'], []),
            'workingPrinciple' => $r['working_principle'] ?? '',
            'usageInstructions' => decodeJsonCol($r['usage_instructions'], []),
            'maintenance' => decodeJsonCol($r['maintenance'], []),
            'safetyTips' => decodeJsonCol($r['safety_tips'], []),
            'commonMistakes' => decodeJsonCol($r['common_mistakes'], []),
            'interestingFacts' => decodeJsonCol($r['interesting_facts'], []),
            'youtubeVideoId' => $r['youtube_video_id'] ?? '',
            'relatedTools' => decodeJsonCol($r['related_tools'], []),
            'quizQuestions' => decodeJsonCol($r['quiz_questions'], []),
        ];
    }

    $cfgRows = $pdo->query('SELECT config_key, payload FROM app_cms_config')->fetchAll();
    $config = [];
    foreach ($cfgRows as $r) {
        $config[$r['config_key']] = decodeJsonCol($r['payload'], null);
    }

    $attemptsCount = (int) $pdo->query('SELECT COUNT(*) FROM exam_attempts')->fetchColumn();

    respond(200, [
        'ok' => true,
        'connected' => true,
        'engine' => 'mysql',
        'categories' => $categories,
        'tools' => $tools,
        'deletedToolIds' => $deletedToolIds,
        'config' => $config,
        'stats' => [
            'categories' => count($categories),
            'tools' => count($tools),
            'attempts' => $attemptsCount,
        ],
    ]);
}

if ($method !== 'POST' && $action !== 'list_attempts') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

$body = $method === 'POST' ? readJsonBody() : [];

// ==================== AUTH & TOKEN VERIFICATION ====================
if ($action === 'verify_token') {
    $actor = verifyAdminAccess($pdo, $env);
    respond(200, ['ok' => true, 'actor' => $actor]);
}

if ($action === 'auth_register') {
    $master = trim((string) ($env['admin_token'] ?? ''));
    $givenMaster = trim((string) ($body['adminToken'] ?? getProvidedToken()));
    if ($master === '' || $givenMaster === '' || !hash_equals($master, $givenMaster)) {
        respond(401, ['ok' => false, 'error' => 'Token Admin Sekolah wajib valid untuk mendaftarkan akun Guru baru.']);
    }
    $fullName = trim((string) ($body['fullName'] ?? ''));
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    $password = (string) ($body['password'] ?? '');
    if ($fullName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 6) {
        respond(422, ['ok' => false, 'error' => 'Nama, email valid, dan kata sandi (min. 6 karakter) wajib diisi.']);
    }
    $check = $pdo->prepare('SELECT id FROM teachers WHERE email = ? LIMIT 1');
    $check->execute([$email]);
    if ($check->fetch()) {
        respond(409, ['ok' => false, 'error' => 'Email tersebut sudah terdaftar. Silakan langsung masuk.']);
    }
    $apiToken = bin2hex(random_bytes(32));
    $ins = $pdo->prepare('INSERT INTO teachers (full_name, email, password_hash, api_token) VALUES (?, ?, ?, ?)');
    $ins->execute([$fullName, $email, password_hash($password, PASSWORD_DEFAULT), $apiToken]);

    respond(200, [
        'ok' => true,
        'token' => $apiToken,
        'user' => ['name' => $fullName, 'email' => $email],
    ]);
}

if ($action === 'auth_login') {
    $email = strtolower(trim((string) ($body['email'] ?? '')));
    $password = (string) ($body['password'] ?? '');
    $stmt = $pdo->prepare('SELECT * FROM teachers WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $teacher = $stmt->fetch();
    if (!$teacher || !password_verify($password, $teacher['password_hash'])) {
        respond(401, ['ok' => false, 'error' => 'Email atau kata sandi salah.']);
    }
    $apiToken = bin2hex(random_bytes(32));
    $upd = $pdo->prepare('UPDATE teachers SET api_token = ? WHERE id = ?');
    $upd->execute([$apiToken, $teacher['id']]);

    respond(200, [
        'ok' => true,
        'token' => $apiToken,
        'user' => ['name' => $teacher['full_name'], 'email' => $teacher['email']],
    ]);
}

// ==================== STUDENT CBT ATTEMPT & REALTIME HEARTBEAT ====================
if ($action === 'heartbeat_attempt') {
    $sessionKey = substr(preg_replace('/[^a-zA-Z0-9_-]/', '', (string) ($body['session_key'] ?? '')), 0, 110);
    if ($sessionKey === '') {
        respond(422, ['ok' => false, 'error' => 'session_key required']);
    }
    $mode = in_array($body['exam_mode'] ?? '', ['pre', 'post'], true) ? $body['exam_mode'] : 'pre';
    $name = substr(trim((string) ($body['student_name'] ?? 'Peserta Didik')), 0, 150);
    $kelas = substr(trim((string) ($body['student_class'] ?? '')), 0, 75);
    $nis = substr(trim((string) ($body['student_nis'] ?? '')), 0, 60);
    $curIdx = max(0, (int) ($body['current_index'] ?? 0));
    $answered = max(0, (int) ($body['answered_count'] ?? 0));
    $total = max(1, (int) ($body['total_questions'] ?? 1));
    $score = max(0, (int) ($body['current_score'] ?? 0));
    $pct = max(0, min(100, (int) ($body['percentage'] ?? 0)));
    $status = in_array($body['status'] ?? '', ['in_progress', 'finished'], true) ? $body['status'] : 'in_progress';

    $stmt = $pdo->prepare("
        INSERT INTO live_sessions (session_key, student_name, student_class, student_nis, exam_mode, current_index, answered_count, total_questions, current_score, percentage, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
            student_name = VALUES(student_name),
            student_class = VALUES(student_class),
            student_nis = VALUES(student_nis),
            exam_mode = VALUES(exam_mode),
            current_index = VALUES(current_index),
            answered_count = VALUES(answered_count),
            total_questions = VALUES(total_questions),
            current_score = VALUES(current_score),
            percentage = VALUES(percentage),
            status = VALUES(status)
    ");
    $stmt->execute([$sessionKey, $name, $kelas, $nis, $mode, $curIdx, $answered, $total, $score, $pct, $status]);
    respond(200, ['ok' => true]);
}

if ($action === 'save_attempt') {
    $mode = in_array($body['exam_mode'] ?? '', ['pre', 'post'], true) ? $body['exam_mode'] : 'pre';
    $score = max(0, (int) ($body['score'] ?? 0));
    $total = max(1, (int) ($body['total_questions'] ?? 1));
    $pct = max(0, min(100, (int) ($body['percentage'] ?? round(($score / $total) * 100))));
    $grade = substr(trim((string) ($body['grade'] ?? 'C')), 0, 4);
    $name = substr(trim((string) ($body['student_name'] ?? 'Peserta Didik')), 0, 150);
    $kelas = substr(trim((string) ($body['student_class'] ?? '')), 0, 75);
    $nis = substr(trim((string) ($body['student_nis'] ?? '')), 0, 60);

    $stmt = $pdo->prepare("
        INSERT INTO exam_attempts (student_name, student_class, student_nis, exam_mode, score, total_questions, percentage, grade, answers)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");
    $stmt->execute([
        $name,
        $kelas,
        $nis,
        $mode,
        $score,
        $total,
        $pct,
        $grade,
        json_encode($body['answers'] ?? new stdClass(), JSON_UNESCAPED_UNICODE),
    ]);
    respond(200, ['ok' => true, 'id' => (int) $pdo->lastInsertId()]);
}

// ==================== PROTECTED ADMIN / GURU ENDPOINTS ====================
verifyAdminAccess($pdo, $env);

if ($action === 'list_attempts') {
    $rows = $pdo->query('SELECT id, student_name, student_class, student_nis, exam_mode, score, total_questions, percentage, grade, created_at FROM exam_attempts ORDER BY id DESC LIMIT 300')->fetchAll();
    $live = $pdo->query("SELECT session_key, student_name, student_class, student_nis, exam_mode, current_index, answered_count, total_questions, current_score, percentage, status, updated_at FROM live_sessions WHERE status = 'in_progress' AND updated_at >= (NOW() - INTERVAL 20 MINUTE) ORDER BY updated_at DESC LIMIT 100")->fetchAll();
    respond(200, ['ok' => true, 'attempts' => $rows, 'liveSessions' => $live]);
}

if ($action === 'upsert_category') {
    upsertCategoryRow($pdo, $body['category'] ?? $body, (int) ($body['sortOrder'] ?? 0));
    respond(200, ['ok' => true]);
}

if ($action === 'delete_category') {
    $id = (string) ($body['id'] ?? '');
    if ($id !== '') {
        $stmt = $pdo->prepare('DELETE FROM categories WHERE id = ?');
        $stmt->execute([$id]);
    }
    respond(200, ['ok' => true]);
}

if ($action === 'upsert_tool') {
    $tool = $body['tool'] ?? $body;
    $isDeleted = !empty($body['isDeleted']);
    upsertToolRow($pdo, $tool, $isDeleted);
    respond(200, ['ok' => true]);
}

if ($action === 'delete_tool') {
    $id = (string) ($body['id'] ?? '');
    $soft = !empty($body['soft']);
    if ($id !== '') {
        if ($soft) {
            if (!empty($body['tool']) && is_array($body['tool'])) {
                upsertToolRow($pdo, $body['tool'], true);
            } else {
                $stmt = $pdo->prepare('UPDATE tools SET is_deleted = 1 WHERE id = ?');
                $stmt->execute([$id]);
            }
        } else {
            $stmt = $pdo->prepare('DELETE FROM tools WHERE id = ?');
            $stmt->execute([$id]);
        }
    }
    respond(200, ['ok' => true]);
}

if ($action === 'upsert_config') {
    $key = (string) ($body['key'] ?? '');
    upsertConfigRow($pdo, $key, $body['payload'] ?? new stdClass());
    respond(200, ['ok' => true]);
}

if ($action === 'sync_all') {
    $pdo->beginTransaction();
    try {
        if (!empty($body['categories']) && is_array($body['categories'])) {
            foreach ($body['categories'] as $idx => $cat) {
                if (is_array($cat)) upsertCategoryRow($pdo, $cat, (int) $idx);
            }
        }
        if (!empty($body['tools']) && is_array($body['tools'])) {
            foreach ($body['tools'] as $tool) {
                if (is_array($tool)) upsertToolRow($pdo, $tool, false);
            }
        }
        if (!empty($body['deletedTools']) && is_array($body['deletedTools'])) {
            foreach ($body['deletedTools'] as $dTool) {
                if (is_array($dTool)) upsertToolRow($pdo, $dTool, true);
            }
        }
        if (!empty($body['configs']) && is_array($body['configs'])) {
            foreach ($body['configs'] as $k => $v) {
                upsertConfigRow($pdo, (string) $k, $v);
            }
        }
        $pdo->commit();
        respond(200, ['ok' => true]);
    } catch (Throwable $e) {
        $pdo->rollBack();
        respond(500, ['ok' => false, 'error' => 'Gagal sinkronisasi SQL: ' . $e->getMessage()]);
    }
}

respond(400, ['ok' => false, 'error' => 'Unknown action']);
