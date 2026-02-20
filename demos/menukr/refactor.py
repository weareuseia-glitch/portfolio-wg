import re
import os

# Liste des pages à traiter
pages = [
    "tarifs.html",
    "ressources.html",
    "contact.html",
    "legal.html",
    "demo.html",
    "connexion.html",
    "inscription.html",
    "partenaires.html"
]

for page in pages:
    if not os.path.exists(page):
        print(f"⚠️  {page} n'existe pas")
        continue
    
    print(f"Traitement de {page}...")
    
    with open(page, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Supprimer le bloc <style>...</style>
    content = re.sub(r'    <style>.*?    </style>\r?\n', '', content, flags=re.DOTALL)
    
    # Remplacer le script inline par le lien externe
    content = re.sub(
        r'    <script>\r?\n        // Footer Glow Effect.*?    </script>',
        '    <script src="assets/js/script.js"></script>',
        content,
        flags=re.DOTALL
    )
    
    with open(page, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"✓ {page} mis à jour")

print("\n✅ Refactorisation terminée !")
