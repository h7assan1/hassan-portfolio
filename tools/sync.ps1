# Portfolio sync - run ONLY when Hassan explicitly asks (rule since 2026-12-20)
#   powershell -ExecutionPolicy Bypass -File tools\sync.ps1            (build + publish)
#   powershell -ExecutionPolicy Bypass -File tools\sync.ps1 -NoPush    (build only, nothing published)
# 1. Runs tools/build_images.py: copies every "source" export (originals untouched), builds the
#    "before" images, WebP full (1600px) + thumbs (760px), and regenerates projects.data.js
# 2. Lists exports that are not yet in the portfolio (and not in "ignoredExports")
# 3. Publishes: git add . ; git commit -m "Update portfolio" ; git push  (origin/main = live site)
#    Skipped when nothing changed, or when files are MISSING.
param([switch]$NoPush, [string]$Message = 'Update portfolio')

$ErrorActionPreference = 'Stop'
$site = Split-Path -Parent $PSScriptRoot          # My_Portfolio_Website

Push-Location $site
try { $out = & python -I (Join-Path $PSScriptRoot 'build_images.py') 2>&1 | ForEach-Object { "$_" }; $code = $LASTEXITCODE } finally { Pop-Location }
$out
if ($code -ne 0) { "Build FAILED (python exit $code)."; exit 1 }
$missing = $out -contains 'MISSING:'

# ---------- 5. Publish to GitHub (live site) ----------
if ($NoPush) { "Publish skipped (-NoPush)."; return }
if ($missing) { "Publish skipped: fix the MISSING files first."; exit 1 }
if (-not (Test-Path (Join-Path $site '.git'))) { "Publish skipped: no git repository in $site."; return }
$ErrorActionPreference = 'Continue'
Push-Location $site
try {
  git add .
  if (-not (git status --porcelain)) { "Publish: nothing new to push (site already up to date)."; return }
  git commit -q -m $Message
  if ($LASTEXITCODE -ne 0) { "Publish FAILED: git commit error."; exit 1 }
  git push -q
  if ($LASTEXITCODE -ne 0) { "Publish FAILED: git push error (check internet / GitHub sign-in). The commit is saved locally; run 'git push' later."; exit 1 }
  "Published: $(git log -1 --format='%h %s') -> $(git remote get-url origin)"
} finally { Pop-Location }
