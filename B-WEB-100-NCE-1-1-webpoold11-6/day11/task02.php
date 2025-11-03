<?php
function render_body($str = ""){
    if ($str == "home" or $str == "php" or $str == "sql"){
        $filename = $str . ".html";
        return file_get_contents($filename);
    } else {
        return '<p>Unknown page</p>';
    }
}
?>
