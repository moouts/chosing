#!/bin/sh
# CHOSING© DEPT. — monta dist/ só com o site público (Vercel e GitHub Pages).
# Fica de fora: os cases antigos (LiciNexus, Infrajus, MSE Naval) até serem refeitos, manual da marca, iconografia, moletom, rascunhos (*-anterior, index-print) e pastas de trabalho.
set -e
cd "$(dirname "$0")"
rm -rf dist && mkdir -p dist/uploads
for f in *.html *.css *.js *.ico *.txt *.xml; do
  case "$f" in
    "CHOSING Manual de Marca.html"|"CHOSING Iconografia.html"|"Moletom CHOSING.html") continue ;;
    manual*|iconografia*|moletom*|*-anterior.html|index-print.html) continue ;;
    licinexus.html|infrajus.html|mse-naval.html) continue ;;  # cases fora do ar até serem refeitos
  esac
  cp "$f" dist/
done
cp -R assets dist/assets
[ -d uploads/mse ] && cp -R uploads/mse dist/uploads/mse
find dist -name .DS_Store -delete
touch dist/.nojekyll
echo "dist/: $(find dist -type f | wc -l | tr -d ' ') arquivos"
