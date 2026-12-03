$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$repo = 'sithumwarunithe-web/yasas'
$gh = Get-Command gh -ErrorAction SilentlyContinue
if (-not $gh) {
  $candidate = Join-Path $env:ProgramFiles 'GitHub CLI\gh.exe'
  if (Test-Path $candidate) { $gh = $candidate } else {
    Write-Host 'Install GitHub CLI first: https://cli.github.com/ (Windows installer).'
    Start-Process 'https://cli.github.com/'
    exit 1
  }
} else { $gh = $gh.Source }
function GH { param([Parameter(ValueFromRemainingArguments=$true)][string[]]$A) & $gh @A; if ($LASTEXITCODE -ne 0) { throw "GitHub command failed: $($A[0])" } }
& $gh auth status --hostname github.com
if ($LASTEXITCODE -ne 0) { GH auth login --hostname github.com --web --git-protocol https }
$head = (GH api "repos/$repo/git/ref/heads/main" --jq '.object.sha').Trim()
$tree = (GH api "repos/$repo/git/commits/$head" --jq '.tree.sha').Trim()
$entries = @()
$files = Get-ChildItem -LiteralPath $PSScriptRoot -File -Recurse -Force | Where-Object { $_.Name -notin @('UPLOAD_YASAS.bat','upload-yasas.ps1','UPLOAD_README.txt') }
foreach ($file in $files) {
  $rel = $file.FullName.Substring($PSScriptRoot.Length+1).Replace('\','/')
  if ($rel -notmatch '^(css/|js/|assets/|index\.html$|OPEN_TUTOR\.html$|\.nojekyll$|README\.md$)') { continue }
  if ($rel -match '(^|/)\.git(/|$)|(^|/)\.env($|\.)|\.key$|(^|/)__pycache__(/|$)') { continue }
  Write-Host "Uploading $rel"
  $json = @{content=[Convert]::ToBase64String([IO.File]::ReadAllBytes($file.FullName));encoding='base64'} | ConvertTo-Json -Compress
  $blob = $json | & $gh api --method POST "repos/$repo/git/blobs" --input - --jq '.sha'
  if ($LASTEXITCODE -ne 0) { throw "Upload failed: $rel" }
  $entries += @{path=$rel;mode='100644';type='blob';sha=$blob.Trim()}
}
$json = @{base_tree=$tree;tree=$entries} | ConvertTo-Json -Depth 8 -Compress
$newtree = $json | & $gh api --method POST "repos/$repo/git/trees" --input - --jq '.sha'
if ($LASTEXITCODE -ne 0) { throw 'Tree creation failed' }
$json = @{message='Publish SFT Learning Lab V12';tree=$newtree.Trim();parents=@($head)} | ConvertTo-Json -Compress
$commit = $json | & $gh api --method POST "repos/$repo/git/commits" --input - --jq '.sha'
if ($LASTEXITCODE -ne 0) { throw 'Commit creation failed' }
GH api --method PATCH "repos/$repo/git/refs/heads/main" -f "sha=$($commit.Trim())" -F force=false | Out-Null
Write-Host 'Website files uploaded successfully.' -ForegroundColor Green
$pages = '{"source":{"branch":"main","path":"/"}}'
$pages | & $gh api --method POST "repos/$repo/pages" --input -
if ($LASTEXITCODE -ne 0) { Write-Host 'Enable Pages manually in Settings > Pages > main > / (root).'; Start-Process "https://github.com/$repo/settings/pages" }
else { Write-Host 'Pages request accepted. Check deployment status in Settings > Pages.'; Start-Process "https://github.com/$repo/settings/pages" }
