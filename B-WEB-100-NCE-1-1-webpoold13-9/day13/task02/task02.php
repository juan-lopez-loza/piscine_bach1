<?php
header('Content-Type: application/json');

$email = $_GET['email'];
if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(200);
} else {
    http_response_code(400);
}
?>