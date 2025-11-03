<?php
$array = array();
function calc_average($array){
    $result = array_sum($array) / count($array);
    return round($result, 1);
}
?>