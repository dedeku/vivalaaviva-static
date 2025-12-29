#!/bin/bash

# Viva la Aviva képek letöltése
# Futtasd: chmod +x download-images.sh && ./download-images.sh

OUTPUT_DIR="public/images"
mkdir -p $OUTPUT_DIR

echo "📦 Képek letöltése a vivalaaviva.hu oldalról..."

# Logo
curl -o "$OUTPUT_DIR/logo.png" "https://framerusercontent.com/images/qXCMhQM7hzzDqyUzYTcCEvJdbk.png"

# Hero / főoldal képek
curl -o "$OUTPUT_DIR/hero-woman.jpeg" "https://framerusercontent.com/images/9GgNLEgdrMM42KnkClzZmk5AT3w.jpeg"
curl -o "$OUTPUT_DIR/rita-portrait.jpg" "https://framerusercontent.com/images/IMASZgKNazkx90BuYH5io7dOL8.jpg"
curl -o "$OUTPUT_DIR/method-1.jpeg" "https://framerusercontent.com/images/0NW3sjxowOPk8g8oV9mS2bp99Q.jpeg"
curl -o "$OUTPUT_DIR/method-2.jpeg" "https://framerusercontent.com/images/ZvTnAhJuK8d1JTBPpTqGkVyI8Ik.jpeg"
curl -o "$OUTPUT_DIR/method-3.jpeg" "https://framerusercontent.com/images/k3s2lfqe9rKcRND6OisaVrPNhkE.jpeg"

# Blog borítóképek
curl -o "$OUTPUT_DIR/blog-stressz.png" "https://framerusercontent.com/images/W7dBih4SDs2f5UcvptZXbISbXto.png"
curl -o "$OUTPUT_DIR/blog-kutatas.png" "https://framerusercontent.com/images/zTE2efJWJsfMBrvxP67tBZ8zk.png"
curl -o "$OUTPUT_DIR/blog-gyakorlatok.png" "https://framerusercontent.com/images/sZFje6yPTuJyWbHpLg9IhqUIls.png"

echo "✅ Képek letöltve a $OUTPUT_DIR mappába!"
echo ""
echo "📊 Letöltött fájlok:"
ls -la $OUTPUT_DIR
echo ""
echo "⚠️  FONTOS: További képek kellehetnek a belső oldalakról!"
echo "    Nézd meg: /oktato-voith-rita, /az-aviva-modszer, /tanfolyamok"
