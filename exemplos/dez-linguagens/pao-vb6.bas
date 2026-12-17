Sub Main()
    Dim Dinheiro As Integer
    Dim Paes As Integer
    Dinheiro = 10
    Paes = 0
    Do While Dinheiro >= 3
        Dinheiro = Dinheiro - 3
        Paes = Paes + 1
    Loop
    If Paes = 3 Then
        MsgBox Paes & " paes, sobra " & Dinheiro
    End If
End Sub
