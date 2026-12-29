#Requires -Version 5.1
function Get-1cPluginRoot {
  param([string]$ProjectRoot = "")
  $root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot "..\..\..")).Path
  if (-not (Test-Path -LiteralPath (Join-Path $root ".codex-plugin\plugin.json"))) {
    throw "Codex plugin manifest missing: $root"
  }
  return $root
}
if ($MyInvocation.InvocationName -ne '.') { Get-1cPluginRoot }
