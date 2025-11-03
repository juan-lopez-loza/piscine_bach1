<?php
function whoami(){
    $name = $_POST["name"];
    $age = $_POST["age"];
    $valid_age = is_numeric($age) && $age > 0;
    if (!$name && !$valid_age) {
        echo "Hi, I have no name.";
    } elseif (!$valid_age) {
            echo "Hi, my name is $name.";
    } elseif (!$name) {
        echo "Hi, I have no name and I'm $age years old.";
    } else {
        echo "Hi, my name is $name and I'm $age years old.";
    }
}
?>