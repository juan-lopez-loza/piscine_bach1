<?php
header('Content-Type: application/json');

$uuid = $_GET["uuid"] ?? null;

$host = getenv("DB_HOST");
$dbname = getenv("DB_NAME");
$user = getenv("DB_USER");
$password = getenv("DB_PASSWORD");
$pdo = new PDO("mysql:host=$host;dbname=$dbname", $user, $password);

if ($uuid == null) {
    $request = $pdo->prepare("SELECT portfolio_uuid, name, firstname FROM users");
    $request->execute();

    $all_user = $request->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($all_user);
} else {
    $response = [
        "users" => [
            "info" => []
        ],
        "experiences" => [
            "stages" => [],
            "work-experience" => [
                "jobs" => [],
                "benevola" => []
            ]
        ],
        "educations" => [
            "schools" => [],
            "degrees" => []
        ],
        "skills" => [
            "language" => [],
            "discipline" => [],
            "tools" => [],
        ]
    ];


    // USER PART
    $request = $pdo->prepare("SELECT firstname, name, email, phone, image FROM users WHERE portfolio_uuid = :uuid");
    $request->execute(["uuid" => $uuid]);
    $user_data = $request->fetch(PDO::FETCH_ASSOC);

    if (!$user_data) {
        http_response_code(400);
        echo json_encode(["message" => "l'utilisateur n'existe pas"]);
        exit;
    }

    $response["users"]["info"] = [
        "name" => $user_data["name"],
        "first-name" => $user_data["firstname"],
        "email" => $user_data["email"],
        "phone-number" => $user_data["phone"],
        "img" => $user_data["image"]
    ];

    // EXPERIENCE GET THE EXPERIENCE TABLE AND ADD IN RESULT
    $request = $pdo->prepare("SELECT * FROM experiences WHERE user_uuid = :uuid");
    $request->execute(["uuid" => $uuid]);
    $experience_data = $request->fetchAll(PDO::FETCH_ASSOC);

    foreach ($experience_data as $experience) {
        if ($experience["categorie"] == "stage") {
            $response["experiences"]["stages"][] = $experience;
        } else if ($experience["categorie"] == "jobs") {
            $response["experiences"]["work-experience"]["jobs"][] = $experience;
        } else if ($experience["categorie"] == "benevola") {
            $response["experiences"]["work-experience"]["benevola"][] = $experience;
        }
    }

    // EDUCATION
    $request = $pdo->prepare("SELECT * FROM schools WHERE user_uuid = :uuid");
    $request->execute(["uuid" => $uuid]);
    $school_data = $request->fetchall(PDO::FETCH_ASSOC);
    foreach ($school_data as $school) {
        $response["educations"]["schools"][] = $school;
    }

    // DEGREES
    $request = $pdo->prepare("SELECT * FROM degrees WHERE user_uuid = :uuid");
    $request->execute(["uuid" => $uuid]);
    $degrees_data = $request->fetchall(PDO::FETCH_ASSOC);
    foreach ($degrees_data as $degrees) {
        $response["educations"]["degrees"][] = $degrees;
    }

    // SKILLS
    $request = $pdo->prepare("SELECT * FROM skills WHERE user_uuid = :uuid");
    $request->execute(["uuid" => $uuid]);
    $skill_data = $request->fetchall(PDO::FETCH_ASSOC);
    foreach ($skill_data as $skill) {
        if ($skill["categorie"] == "language") {
            $response["skills"]["language"][] = $skill;
        } else if ($skill["categorie"] == "discipline") {
            $response["skills"]["discipline"][] = $skill;
        } else if ($skill["categorie"] == "tools") {
            $response["skills"]["tools"][] = $skill;
        }
    }

    echo json_encode($response);
}