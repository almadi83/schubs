#!/bin/sh
# Baut die Android-App: sh android/bauen.sh SDK-ORDNER SCHLÜSSEL.p12 KENNWORTDATEI ZIEL.apk
# Der Schlüssel gehört nie ins Repo. Ohne denselben Schlüssel lässt sich eine installierte App nicht aktualisieren.
set -eu
SDK=$1; KEY=$2; PASS=$3; OUT=$4; cd "$(dirname "$0")/.."
BT=$(ls -d "$SDK"/build-tools/*/ | tail -1); JAR=$(ls "$SDK"/platforms/*/android.jar | tail -1); T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
V=$(sed -n 's/.*VERSION = "\([0-9.]*\)".*/\1/p' js/ui/title.js); CODE=$(echo "$V" | awk -F. '{print $1*10000+$2*100+$3}')
mkdir -p "$T/assets/spiel" "$T/res/mipmap-xxxhdpi" "$T/k" "$T/d"; cp -r index.html dateien.json favicon.ico manifest.webmanifest js levels css assets vendor "$T/assets/spiel/"
cp -r android/res/values "$T/res/"; cp assets/icon-192.png "$T/res/mipmap-xxxhdpi/icon.png"
"$BT/aapt2" compile --dir "$T/res" -o "$T/res.zip"
"$BT/aapt2" link -o "$T/a.apk" -I "$JAR" --manifest android/AndroidManifest.xml -A "$T/assets" --min-sdk-version 26 --target-sdk-version 30 --version-code "$CODE" --version-name "$V" "$T/res.zip"
javac -nowarn -source 8 -target 8 -Xlint:-options -cp "$JAR" -d "$T/k" android/src/schubs/spiel/*.java
"$BT/d8" --release --min-api 26 --lib "$JAR" --output "$T/d" $(find "$T/k" -name '*.class')
(cd "$T/d" && zip -q "$T/a.apk" classes.dex); "$BT/zipalign" -f 4 "$T/a.apk" "$T/b.apk"
"$BT/apksigner" sign --ks "$KEY" --ks-type PKCS12 --ks-pass "file:$PASS" --out "$OUT" "$T/b.apk"; rm -f "$OUT.idsig"; "$BT/apksigner" verify "$OUT"; echo "Schubs $V gebaut: $OUT"
