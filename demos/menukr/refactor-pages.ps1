# Script PowerShell pour refactoriser toutes les pages HTML
# Remplace les styles inline et scripts par des liens vers les fichiers externes

$pages = @(
    "solutions.html",
    "tarifs.html",
    "ressources.html",
    "contact.html",
    "legal.html",
    "demo.html",
    "connexion.html",
    "inscription.html",
    "partenaires.html"
)

foreach ($page in $pages) {
    Write-Host "Traitement de $page..." -ForegroundColor Cyan
    
    $content = Get-Content $page -Raw -Encoding UTF8
    
    # 1. Mettre à jour le chemin du favicon
    $content = $content -replace 'href="favicon\.svg"', 'href="assets/img/favicon.svg"'
    
    # 2. Supprimer la balise link Material Icons en double
    $content = $content -replace '<link\s+href="https://fonts\.googleapis\.com/css2\?family=Material\+Symbols\+Outlined:wght,FILL@100\.\.700,0\.\.1&amp;display=swap"\s+rel="stylesheet"\s*/>\s+<link\s+href="https://fonts\.googleapis\.com/css2\?family=Material\+Symbols\+Outlined:wght,FILL@100\.\.700,0\.\.1&amp;display=swap"\s+rel="stylesheet"\s*/>', '<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet" />'
    
    # 3. Ajouter le lien vers style.css après Material Icons
    if ($content -notmatch 'href="assets/css/style\.css"') {
        $content = $content -replace '(<link\s+href="https://fonts\.googleapis\.com/css2\?family=Material\+Symbols\+Outlined:wght,FILL@100\.\.700,0\.\.1&amp;display=swap"\s+rel="stylesheet"\s*/>)', '$1`n    <link rel="stylesheet" href="assets/css/style.css" />'
    }
    
    # 4. Supprimer le bloc <style>...</style>
    $content = $content -replace '(?s)<style>.*?</style>\s*', ''
    
    # 5. Remplacer le script inline par le lien vers script.js
    $content = $content -replace '(?s)<script>\s*//\s*Footer\s*Glow\s*Effect.*?</script>', '<script src="assets/js/script.js"></script>'
    
    # Sauvegarder le fichier
    $content | Set-Content $page -Encoding UTF8 -NoNewline
    
    Write-Host "✓ $page mis à jour" -ForegroundColor Green
}

Write-Host "`nRefactorisation terminée !" -ForegroundColor Green
