# UTF-8 BOM required for PowerShell 5.1 to read Vietnamese paths
# Inline all JSX dependencies into each HTML file so it can be opened directly via file://
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

function Embed-Flow {
  param([string]$folder, [string]$cssFile, [string[]]$jsFiles, [string[]]$jsxFiles)
  $folderPath = Join-Path $root $folder
  $htmlPath = (Get-ChildItem -Path $folderPath -Filter '*.html' | Select-Object -First 1).FullName
  if (-not $htmlPath) { Write-Output "No HTML in $folderPath"; return }

  $html = Get-Content $htmlPath -Raw -Encoding UTF8

  if ($cssFile) {
    $cssPath = Join-Path $root $cssFile
    $cssContent = Get-Content $cssPath -Raw -Encoding UTF8
    $html = $html -replace '<link rel="stylesheet" href="[^"]+styles\.css"[^>]*/>', "<style>`n$cssContent`n</style>"
  }

  $inlineBlocks = @()
  foreach ($jsFile in $jsFiles) {
    if (-not $jsFile) { continue }
    $content = Get-Content (Join-Path $root $jsFile) -Raw -Encoding UTF8
    $inlineBlocks += "<script>`n$content`n</script>"
  }
  foreach ($jsxFile in $jsxFiles) {
    if (-not $jsxFile) { continue }
    $content = Get-Content (Join-Path $root $jsxFile) -Raw -Encoding UTF8
    $inlineBlocks += "<script type=`"text/babel`">`n$content`n</script>"
  }

  $html = [regex]::Replace($html, '<script[^>]*\bsrc="(?!https?:)[^"]*\.jsx"[^>]*></script>', '', 'IgnoreCase')
  $html = [regex]::Replace($html, '<script[^>]*\bsrc="(?!https?:)[^"]*\.js"[^>]*></script>', '', 'IgnoreCase')
  $combined = ($inlineBlocks -join "`n")
  $html = $html -replace '</body>', "$combined`n</body>"

  [IO.File]::WriteAllText($htmlPath, $html, [System.Text.UTF8Encoding]::new($false))
  Write-Output "Inlined: $htmlPath  ($([int]((Get-Item $htmlPath).Length/1024)) KB)"
}

Embed-Flow -folder 'ai-tao-bai-hoc' `
  -cssFile  'ai-tao-bai-hoc/styles.css' `
  -jsFiles  @('ai-tao-bai-hoc/data.js') `
  -jsxFiles @('ai-tao-bai-hoc/icons.jsx','ai-tao-bai-hoc/wizard.jsx','ai-tao-bai-hoc/app.jsx')

Embed-Flow -folder 'tao-su-kien' `
  -cssFile  'shared/styles.css' `
  -jsxFiles @('shared/icons.jsx','tao-su-kien/app.jsx')

Embed-Flow -folder 'them-giao-vien' `
  -cssFile  'shared/styles.css' `
  -jsxFiles @('shared/icons.jsx','them-giao-vien/app.jsx')

Embed-Flow -folder 'them-hoc-sinh' `
  -cssFile  'shared/styles.css' `
  -jsxFiles @('shared/icons.jsx','them-hoc-sinh/app.jsx')

Write-Output ""
Write-Output "Done."
