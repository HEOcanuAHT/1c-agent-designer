#Requires -Version 5.1
param([Parameter(Mandatory)][string]$Skills)
$ErrorActionPreference = 'Stop'
$cases = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'scenarios.json') -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($case in $cases) {
  foreach ($name in $case[1]) {
    if (!(Test-Path -LiteralPath (Join-Path $Skills "$name/SKILL.md"))) { throw "Missing $name" }
  }
  if (!$case[3]) { continue }
  $script = Join-Path $Skills $case[3]
  $errors = $null
  $ast = [System.Management.Automation.Language.Parser]::ParseFile($script,[ref]$null,[ref]$errors)
  if ($errors) { throw "$script $errors" }
  $params = $ast.ParamBlock.Parameters
  foreach ($required in (@('ProjectRoot') + @($case[5]))) {
    if ($required -and $params.Name.VariablePath.UserPath -notcontains $required) {
      throw "$script missing -$required"
    }
  }
  if ($case[4]) {
    $action = $params | Where-Object { $_.Name.VariablePath.UserPath -eq 'Action' }
    $values = $action.Attributes | Where-Object { $_.TypeName.Name -eq 'ValidateSet' }
    if ($values.PositionalArguments.Value -notcontains $case[4]) { throw "$script missing action $($case[4])" }
  }
}
Write-Output "Scenario dependencies checked: $($cases.Count)"
