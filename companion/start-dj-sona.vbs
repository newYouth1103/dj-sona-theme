Set fso = CreateObject("Scripting.FileSystemObject")
Set WshShell = CreateObject("WScript.Shell")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
watcherPath = fso.BuildPath(scriptDir, "dj-sona-watcher.mjs")
WshShell.Run "node """ & watcherPath & """", 0, False
