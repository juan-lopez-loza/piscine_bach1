<?php
function dynamic_body(){
    $page = $_GET["page"];
    $char = ["home", "php", "sql"];
    if (in_array($page, $char)){
        return file_get_contents($page . ".html");
    } else {
        return '<p>Unknown page</p>';
    }
}
?>