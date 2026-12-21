#!/bin/bash
# Creates a double-clickable "Aliquot Search" app on the Mac Desktop.
# Run once after downloading the repo.

DIR="$(cd "$(dirname "$0")" && pwd)"
APP=~/Desktop/Aliquot\ Search.app

cat > /tmp/aliquot_launcher.applescript << APPLESCRIPT
do shell script "cd '$DIR' && ./start.sh > /tmp/spatial-bio-server.log 2>&1 &"
delay 2
open location "http://localhost:8080"
APPLESCRIPT

osacompile -o "$APP" /tmp/aliquot_launcher.applescript

# Apply icon
sips -s format icns "$DIR/chrome-extension/icon.png" --out /tmp/aliquot_icon.icns 2>/dev/null
cp /tmp/aliquot_icon.icns "$APP/Contents/Resources/droplet.icns"
touch "$APP"

echo "✓ Aliquot Search added to your Desktop."
echo "  Double-click it to launch the tool."
echo "  (If macOS blocks it: right-click → Open → Open)"
