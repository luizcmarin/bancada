program Pao;
{$APPTYPE CONSOLE}
var
  Dinheiro, Paes: Integer;
begin
  Dinheiro := 10;
  Paes := 0;
  while Dinheiro >= 3 do
  begin
    Dinheiro := Dinheiro - 3;
    Paes := Paes + 1;
  end;
  if Paes = 3 then
    WriteLn(Paes, ' paes, sobra ', Dinheiro);
end.
