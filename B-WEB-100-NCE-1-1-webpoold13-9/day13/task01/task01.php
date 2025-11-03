<?php
header('Content-Type: application/json');

$name = isset($_GET['name']) ? $_GET['name'] : 'Nom non fourni';
$response_data = ['name' => $name];

echo json_encode($response_data);
?>