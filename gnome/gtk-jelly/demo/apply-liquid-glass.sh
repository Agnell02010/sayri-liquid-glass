#!/usr/bin/env bash
# Applica il blocco liquid glass della demo (.jelly-demo) ai gtk.css dell'utente
# e alle copie sorgente del tema MacTahoe, cosi' non sparisce quando il tema
# viene ricopiato. Il blocco e' quasi tutto limitato a .jelly-demo; le uniche
# regole globali sono lo spessore della pista dello slider (le stesse di
# pulsar.css).
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
H="${HOME:?}"
SRC="$HERE/liquid-glass.css"

[ -f "$SRC" ] || { echo "manca $SRC"; exit 1; }

targets=(
    "$H/.config/gtk-4.0/gtk.css"
    "$H/.config/gtk-4.0/gtk-dark.css"
    "$H/.local/share/themes/MacTahoe-Dark/gtk-4.0/gtk.css"
    "$H/.local/share/themes/MacTahoe-Dark/gtk-4.0/gtk-dark.css"
    "$H/.local/share/themes/MacTahoe-Dark-solid/gtk-4.0/gtk.css"
    "$H/.local/share/themes/MacTahoe-Dark-solid/gtk-4.0/gtk-dark.css"
    "$H/.local/share/themes/MacTahoe-Light/gtk-4.0/gtk.css"
    "$H/.local/share/themes/MacTahoe-Light/gtk-4.0/gtk-dark.css"
    "$H/.local/share/themes/MacTahoe-Light-solid/gtk-4.0/gtk.css"
    "$H/.local/share/themes/MacTahoe-Light-solid/gtk-4.0/gtk-dark.css"
)

n=0
for f in "${targets[@]}"; do
    [ -f "$f" ] || continue
    # toglie una versione precedente del blocco, se c'e'
    if grep -q -- "PULSAR-LIQUID-GLASS v" "$f"; then
        sed -i "/>>> PULSAR-LIQUID-GLASS v[0-9]* >>>/,/end PULSAR-LIQUID-GLASS v[0-9]*/d" "$f" || continue
        sed -i -e :a -e '/^\n*$/{$d;N;ba' -e '}' "$f" 2>/dev/null || true
    fi
    [ -f "$f.bak-liquid-glass" ] || cp -f "$f" "$f.bak-liquid-glass" 2>/dev/null || true
    { printf '\n'; cat "$SRC"; } >> "$f" || continue
    n=$((n + 1))
done
echo "liquid glass applicato a $n file"
