<?php

$json_data = file_get_contents('php://input');
$data = json_decode($json_data, true);
$form = $data["form"] ?? null;

function generate_uuid() {
    return sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
        mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff),
        mt_rand(0, 0x0fff) | 0x4000,
        mt_rand(0, 0x3fff) | 0x8000,
        mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
    );
}

try {
    if ($form) {
        $uuid = generate_uuid();

        $host = getenv("DB_HOST");
        $dbname = getenv("DB_NAME");
        $user = getenv("DB_USER");
        $password = getenv("DB_PASSWORD");
        $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $password);

        $pdo->beginTransaction();

        $user_info = $form["users"]["info"];

        $uploadDirs = "../upload/";
        $image_data = explode(";base64,",$user_info["img"]);
        $imagebase64 = base64_decode($image_data[1]);
        $name_img = uniqid();
        $path_image = $uploadDirs . $name_img . '.png';
        file_put_contents($path_image, $imagebase64);

        $sqlUserInfo = "INSERT INTO users (portfolio_uuid, firstname, name, email, phone, image) VALUES (:uuid, :firstname, :name, :email, :phone, :image)";
        $request = $pdo->prepare($sqlUserInfo);
        $request->execute([
            ':uuid' => $uuid,
            ':firstname' => $user_info['first-name'],
            ':name' => $user_info['name'],
            ':email' => $user_info['email'],
            ':phone' => $user_info['phone-number'],
            ':image' => "photo/" . $name_img . ".png"
        ]);

        $experiences_info = $form["experiences"];

        $sqlExperiences = "INSERT INTO experiences (name, description, date_start, date_end, categorie, user_uuid) VALUES (:name, :description, :date_start, :date_end, :categorie, :uuid)";
        $request = $pdo->prepare($sqlExperiences);
        foreach ($experiences_info["stages"] as $stage) {
            $request->execute([
                ':name' => $stage["name"],
                ':description' => $stage["description"],
                ':date_start' => $stage["date-start"],
                ':date_end' => $stage["date-end"],
                ':categorie' => "stage",
                ':uuid' => $uuid
            ]);
        }

        foreach ($experiences_info["work-experience"]['jobs'] as $stage) {
            $request->execute([
                ':name' => $stage["name"],
                ':description' => $stage["description"],
                ':date_start' => $stage["date-start"],
                ':date_end' => $stage["date-end"],
                ':categorie' => "jobs",
                ':uuid' => $uuid
            ]);
        }

        foreach ($experiences_info["work-experience"]['benevola'] as $stage) {
            $request->execute([
                ':name' => $stage["name"],
                ':description' => $stage["description"],
                ':date_start' => $stage["date-start"],
                ':date_end' => $stage["date-end"],
                ':categorie' => "benevola",
                ':uuid' => $uuid
            ]);
        }

        $sqlEducation = "INSERT INTO schools (name, city, categorie, user_uuid) VALUES (:name, :city, :category, :uuid)";
        $request = $pdo->prepare($sqlEducation);
        foreach ($form["educations"]["schools"] as $school) {
            $request->execute([
                ':name' => $school["name"],
                ':city' => $school["city"],
                ':category' => $school["categorie"],
                ':uuid' => $uuid
            ]);
        }

        $sqlDegrees = "INSERT INTO degrees (name, user_uuid) VALUES (:name, :uuid)";
        $request = $pdo->prepare($sqlDegrees);
        foreach ($form["educations"]["degrees"] as $degree) {
            $request->execute([
                ':name' => $degree["name"],
                ':uuid' => $uuid
            ]);
        }

        $sqlSkills = "INSERT INTO skills (name, lvl, categorie, user_uuid) VALUES (:name, :lvl, :categorie, :uuid)";
        $request = $pdo->prepare($sqlSkills);
        foreach ($form["skills"]["language"] as $language) {
            $request->execute([
                ':name' => $language["name"],
                ':lvl' => $language["lvl"],
                ':categorie' => "language",
                ':uuid' => $uuid
            ]);
        }

        foreach ($form["skills"]["discipline"] as $language) {
            $request->execute([
                ':name' => $language["name"],
                ':lvl' => $language["lvl"],
                ':categorie' => "discipline",
                ':uuid' => $uuid
            ]);
        }

        foreach ($form["skills"]["tools"] as $language) {
            $request->execute([
                ':name' => $language["name"],
                ':lvl' => $language["lvl"],
                ':categorie' => "tools",
                ':uuid' => $uuid
            ]);
        }

        $pdo->commit();

        header('Content-Type: application/json');
        echo json_encode(["redirect" => "/view?uuid=$uuid"]);
        exit;
    } else {
        http_response_code(400);
        exit;
    }
} catch (Throwable $e) {
    if (isset($pdo)) $pdo->rollBack();

    header('Content-Type: application/json');
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Erreur de base de données.', 'error_detail' => $e->getMessage()]);
    exit;
}
