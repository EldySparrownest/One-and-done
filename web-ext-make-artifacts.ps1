$source = "."
$excluded = @("*.ps1", "web-ext-artifacts", ".git", ".gitignore", "README.md")

try {
    npx web-ext build --source-dir $source --artifacts-dir ".\web-ext-artifacts" --ignore-files $excluded
} catch {
    Write-Host "Error: $_"
    pause
}