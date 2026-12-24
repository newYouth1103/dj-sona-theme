# Adds --remote-debugging-port=0 to Antigravity Start Menu (and Desktop, if present) shortcuts.
$targets = @(
  "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Antigravity.lnk",
  "$env:USERPROFILE\Desktop\Antigravity.lnk"
)
$flag = '--remote-debugging-port=0'
$ws = New-Object -ComObject WScript.Shell
foreach ($lnk in $targets) {
  if (Test-Path $lnk) {
    $s = $ws.CreateShortcut($lnk)
    if ($s.Arguments -notmatch '--remote-debugging-port') {
      $s.Arguments = ($s.Arguments + " $flag").Trim()
      $s.Save()
      Write-Output "Updated shortcut: $lnk -> $($s.Arguments)"
    } else {
      Write-Output "Already set: $lnk -> $($s.Arguments)"
    }
  }
}
