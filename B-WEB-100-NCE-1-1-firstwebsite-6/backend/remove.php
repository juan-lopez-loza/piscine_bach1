<?php

$json_data = file_get_contents('php://input');
$data = json_decode($json_data, true);
$uuid = $data["uuid"] ?? null;

if ($uuid) {
    $host = getenv("DB_HOST");
    $dbname = getenv("DB_NAME");
    $user = getenv("DB_USER");
    $password = getenv("DB_PASSWORD");
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $password);
    try {
        $pdo->beginTransaction();

        $get_image = "SELECT image FROM users WHERE portfolio_uuid = :uuid";
        $stmt = $pdo->prepare($get_image);
        $stmt->execute([":uuid" => $uuid]);
        $image_path = $stmt->fetch(PDO::FETCH_ASSOC);
        unlink("../upload/" . explode("/", $image_path["image"])[1]);

        $sqlRemove = "DELETE FROM users WHERE portfolio_uuid = :uuid";
        $removeBegin = $pdo->prepare($sqlRemove);
        $removeBegin->execute([":uuid"=>$uuid]);
        $pdo->commit();
    } catch (PDOException $e) {
        $pdo->rollBack();
        http_response_code(500);
    }
} else{
    http_response_code(400);
}

