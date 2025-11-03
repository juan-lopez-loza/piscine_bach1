<?php
$json_data = file_get_contents('php://input');
$data = json_decode($json_data, true);
$uuid = $data["uuid"] ?? null;
$form = $data["form"] ?? null;

if ($uuid && $form) {
    $host = getenv("DB_HOST");
    $dbname = getenv("DB_NAME");
    $user = getenv("DB_USER");
    $password = getenv("DB_PASSWORD");
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $password);

    try {
        $pdo->beginTransaction();

        if (!isset($form["users"]["info"]["img"])) {
            $update_users = "UPDATE users SET firstname=:firstname, name=:name, email=:email, phone=:phone WHERE portfolio_uuid=:uuid";
            $pdo->prepare($update_users)->execute([
                ":uuid" => $uuid,
                ":firstname" => $form["users"]["info"]["first-name"],
                ":name" => $form["users"]["info"]["name"],
                ":email" => $form["users"]["info"]["email"],
                ":phone" => $form["users"]["info"]["phone-number"]
            ]);
        } else {
            $get_image = "SELECT image FROM users WHERE portfolio_uuid = :uuid";
            $stmt = $pdo->prepare($get_image);
            $stmt->execute([":uuid" => $uuid]);
            $image_path = $stmt->fetch(PDO::FETCH_ASSOC);
            unlink("../upload/" . explode("/", $image_path["image"])[1]);

            $image_data = explode(";base64,", $form["users"]["info"]["img"]);
            $imagebase64 = base64_decode($image_data[1]);
            file_put_contents("../upload/" . explode("/", $image_path["image"])[1], $imagebase64);

            $update_users = "UPDATE users SET firstname=:firstname, name=:name, email=:email, phone=:phone, image=:img WHERE portfolio_uuid=:uuid";
            $pdo->prepare($update_users)->execute([
                ":uuid" => $uuid,
                ":firstname" => $form["users"]["info"]["first-name"],
                ":name" => $form["users"]["info"]["name"],
                ":email" => $form["users"]["info"]["email"],
                ":phone" => $form["users"]["info"]["phone-number"],
                ":img" => $image_path["image"]
            ]);
        }

        $remove = $pdo->prepare("DELETE FROM experiences WHERE user_uuid=:uuid");
        $remove->execute([":uuid" => $uuid]);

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

        $remove = $pdo->prepare("DELETE FROM schools WHERE user_uuid=:uuid");
        $remove->execute([":uuid" => $uuid]);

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

        $remove = $pdo->prepare("DELETE FROM degrees WHERE user_uuid=:uuid");
        $remove->execute([":uuid" => $uuid]);

        $sqlDegrees = "INSERT INTO degrees (name, user_uuid) VALUES (:name, :uuid)";
        $request = $pdo->prepare($sqlDegrees);
        foreach ($form["educations"]["degrees"] as $degree) {
            $request->execute([
                ':name' => $degree["name"],
                ':uuid' => $uuid
            ]);
        }

        $remove = $pdo->prepare("DELETE FROM skills WHERE user_uuid=:uuid");
        $remove->execute([":uuid" => $uuid]);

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

    } catch (Throwable $e) {
        if (isset($pdo)) $pdo->rollBack();

        header('Content-Type: application/json');
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Erreur de base de données.', 'error_detail' => $e->getMessage()]);
        exit;
}
} else {
    http_response_code(400);
}