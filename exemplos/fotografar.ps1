# SPDX-License-Identifier: MIT-0
# Abre um programa, fotografa a janela dele sem roubar o foco e fecha.
# Opens a program, captures its window without stealing focus and closes it.
#
#   .\fotografar.ps1 -Exe dist\Borda.exe -Saida foto.png

param(
  [Parameter(Mandatory)][string]$Exe,
  [string]$Saida = 'foto.png',
  [int]$Espera = 3
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type @'
using System;
using System.Runtime.InteropServices;
public static class Janela {
  [DllImport("user32.dll")] public static extern bool SetProcessDPIAware();
  [DllImport("user32.dll")] public static extern bool PrintWindow(IntPtr h, IntPtr dc, uint flags);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr h, out RECT r);
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int L, T, R, B; }
}
'@

[void][Janela]::SetProcessDPIAware()
$Saida = [IO.Path]::GetFullPath([IO.Path]::Combine((Get-Location).Path, $Saida))
$p = Start-Process -FilePath $Exe -PassThru -WindowStyle Normal
try {
  $fim = (Get-Date).AddSeconds(20)
  while ($p.MainWindowHandle -eq 0 -and (Get-Date) -lt $fim) { Start-Sleep -Milliseconds 200; $p.Refresh() }
  if ($p.MainWindowHandle -eq 0) { throw 'janela nao apareceu / 창이 나타나지 않음 / no window' }
  Start-Sleep -Seconds $Espera
  $h = $p.MainWindowHandle
  [void][Janela]::ShowWindow($h, 4)
  $r = New-Object Janela+RECT
  [void][Janela]::GetWindowRect($h, [ref]$r)
  $bmp = New-Object System.Drawing.Bitmap ($r.R - $r.L), ($r.B - $r.T)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $dc = $g.GetHdc()
  [void][Janela]::PrintWindow($h, $dc, 2)
  $g.ReleaseHdc($dc); $g.Dispose()
  New-Item -ItemType Directory -Force (Split-Path $Saida) | Out-Null
  $bmp.Save($Saida, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
  Write-Host "foto: $Saida"
} finally {
  if (-not $p.HasExited) { Stop-Process -Id $p.Id -Force }
}
