<?php

function sequence(int $n): void {
    $term = "1";

    if ($n < 0) {
        return;
    }
    for ($i = 0; $i <= $n; $i++) {
        $terms = str_split($term);
        $count = 1;
        $next = "";
        echo "$term\n";

        foreach($terms as $k => $char) {
            if (isset($term[$k + 1]) && $terms[$k] === $terms[$k+1]) {
                $count++;
            } else {
                $next .= $count . $terms[$k];
                $count = 1;
            }
        }
        $term = $next;
    }
}
?>