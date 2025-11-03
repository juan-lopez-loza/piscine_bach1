<?php

$array = array();
function get_shortest($array){
    $shortest = $array[0];
    foreach ($array as $word) {
        if (strlen($word) < strlen($shortest)) {
            $shortest = $word;
        }
    }
    return $shortest;
}
?>