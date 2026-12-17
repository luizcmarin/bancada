  PROGRAM
  MAP
  END
Dinheiro  LONG(10)
Paes      LONG(0)
  CODE
  LOOP WHILE Dinheiro >= 3
    Dinheiro = Dinheiro - 3
    Paes = Paes + 1
  END
  IF Paes = 3
    MESSAGE(Paes & ' paes, sobra ' & Dinheiro)
  END
