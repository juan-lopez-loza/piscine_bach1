<?php
function calc($operator, $nbr1, $nbr2) {
    if ($operator == "+") {
        $result = $nbr1 + $nbr2 ;
    } elseif ($operator == "-") {
        $result = $nbr1 - $nbr2;
    } elseif ($operator == "*") {
        $result = $nbr1 * $nbr2;
    } elseif ($operator == "/" && $nbr2 != 0) {
        $result = $nbr1 / $nbr2;
    } elseif ($operator == "/" && $nbr2 == 0) {
        $result = "Cannot divide by 0";
    } elseif ($operator == "%") {
        $result = $nbr1 % $nbr2;
    } else {
        $result = "Unknown operator.";
    }
    return $result;
}
?>