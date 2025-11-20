# Better PowerShell script to fix imports

# Fix all files in components subdirectories (2 levels deep)
Get-ChildItem -Path "e:\Project Folders\3D Portfolio\frontend\src\components\*\*.jsx" | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $content = $content -replace '\.\./\.\./\.\./\.\./\.\./\.\./\.\./utils/', '../../utils/'
    $content = $content -replace '\.\./\.\./\.\./\.\./\.\./\.\./\.\./hooks/', '../../hooks/'
    $content = $content -replace '\.\./\.\./\.\./\.\./\.\./\.\./\.\./services/', '../../services/'
    $content = $content -replace '\.\./\.\./\.\./\.\./\.\./\.\./\.\./context/', '../../context/'
    $content = $content -replace '\.\./\.\./\.\./\.\./\.\./\.\./\.\./components/', '../../components/'
    Set-Content -Path $_.FullName -Value $content -NoNewline
}

Write-Host "Fixed component imports!"
