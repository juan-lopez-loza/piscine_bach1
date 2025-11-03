<?php

function dog_bark($woof_nb){
    if ($woof_nb > 0) {
        for ($i = 0; $i < $woof_nb; $i++) {
            if ($i > 0){
                echo " ";
            }
            echo "woof";
        }
        echo "\n";
    }
}
?>

