int dinheiro = 10;
int paes = 0;
while (dinheiro >= 3)
{
    dinheiro = dinheiro - 3;
    paes = paes + 1;
}
if (paes == 3)
{
    Console.WriteLine($"{paes} paes, sobra {dinheiro}");
}
