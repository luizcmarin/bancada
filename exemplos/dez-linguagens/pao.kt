fun main() {
    var dinheiro = 10
    var paes = 0
    while (dinheiro >= 3) {
        dinheiro = dinheiro - 3
        paes = paes + 1
    }
    if (paes == 3) {
        println("$paes paes, sobra $dinheiro")
    }
}
