<?php
function form_is_submitted(){
    if (isset($_POST["submit"])) {
        return true;
    } else {
        return false;
    }
}
function whoami(){
    $name = $_POST["name"];
    $age = $_POST["age"];
    $curriculum = $_POST["curriculum"];
    $valid_age = is_numeric($age) && $age > 0;
    if ($name === "" && !$valid_age && empty($curriculum)) {
        echo "Hi, I have no name.I have no curriculum";
    } elseif (!$valid_age) {
        echo "Hi, my name is $name.I'm a student of $curriculum.";
    } elseif ($name === "") {
        echo "Hi, I have no name and I'm $age years old.I'm a student of $curriculum.";
    } else {
        echo "Hi, my name is $name and I'm $age years old.I'm a student of $curriculum.";
    }
}
?>