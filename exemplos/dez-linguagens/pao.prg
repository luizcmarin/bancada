LOCAL dinheiro := 10
LOCAL paes := 0
DO WHILE dinheiro >= 3
   dinheiro := dinheiro - 3
   paes := paes + 1
ENDDO
IF paes == 3
   ? paes, "paes, sobra", dinheiro
ENDIF
