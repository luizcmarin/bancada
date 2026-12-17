<?php
$dinheiro = 10;
$paes = 0;
while ($dinheiro >= 3) {
    $dinheiro = $dinheiro - 3;
    $paes = $paes + 1;
}
if ($paes === 3) {
    echo "$paes paes, sobra $dinheiro";
}
