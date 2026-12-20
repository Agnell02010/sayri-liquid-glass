#!/usr/bin/env bash
# Make the GNOME "Liquid Glass" extension paint Sayri's glass hosts.
#
# The extension ships with a hard-coded exclusion for Sayri and Welcome
# windows in dist/applicationManager.js.  This script removes that one line
# (and can put it back) in the user copy of the extension.  A backup is kept
# next to the file.
#
# Usage:
#   ./liquid-glass-ext-compat.sh status
#   ./liquid-glass-ext-compat.sh on
#   ./liquid-glass-ext-compat.sh off
#
# After `on`/`off`, reload the extension (or log out and back in) so GNOME
# Shell re-reads the JavaScript:
#   gnome-extensions disable liquid-glass@thinkingcoding1231.gmail.com
#   gnome-extensions enable  liquid-glass@thinkingcoding1231.gmail.com
set -euo pipefail

UUID="liquid-glass@thinkingcoding1231.gmail.com"
REL="dist/applicationManager.js"
USER_DIR="$HOME/.local/share/gnome-shell/extensions/$UUID"
SYS_DIR="/usr/share/gnome-shell/extensions/$UUID"
ACTION="${1:-status}"

find_file() {
  if [[ -f "$USER_DIR/$REL" ]]; then
    printf '%s\n' "$USER_DIR/$REL"
  elif [[ -f "$SYS_DIR/$REL" ]]; then
    printf '%s\n' "$SYS_DIR/$REL"
  fi
}

file="$(find_file)"
if [[ -z "$file" ]]; then
  echo "Liquid Glass extension not found (looked in $USER_DIR and $SYS_DIR)." >&2
  exit 1
fi

case "$ACTION" in
  status)
    if grep -q '_wm\.includes("sayri")' "$file"; then
      echo "exclusion: PRESENT in $file"
      echo "Run '$0 on' to remove it."
    else
      echo "exclusion: absent in $file (Sayri hosts can be glassed)"
    fi
    if grep -q '_applySayriRadius' "$file"; then
      echo "radius patch: present in $file"
    else
      echo "radius patch: absent in $file (glass uses the global app radius)"
    fi
    ;;

  on)
    if [[ ! -w "$file" ]]; then
      echo "Cannot write $file." >&2
      echo "Try:  sudo $0 on" >&2
      exit 1
    fi
    backup="$file.sayri-bak"
    if [[ ! -f "$backup" ]]; then
      cp -a "$file" "$backup"
      echo "backup: $backup"
    fi
    python3 - "$file" <<'PY'
import sys

path = sys.argv[1]
with open(path, "r", encoding="utf-8") as fh:
    src = fh.read()

changed = False

# 1. Drop the hard-coded Sayri exclusion.
lines = src.splitlines(keepends=True)
kept = [ln for ln in lines if '_wm.includes("sayri")' not in ln]
if len(kept) != len(lines):
    src = "".join(kept)
    changed = True

# 2. Per-window corner radius for Sayri's glass hosts.  The host window
#    title is "sayri-glass-r<px>"; the pill asks for a capsule (a huge
#    radius, clamped by the shader to half the shorter side) and the card
#    for a radius concentric with its Cairo corner.
if "_applySayriRadius" not in src:
    helper = '''    /**
     * Sayri's glass hosts carry their corner radius in the window title
     * ("sayri-glass-r<px>"): the pill asks for a capsule, the response card
     * for a radius concentric with its Cairo corner.
     */
    _applySayriRadius(glass, metaWin) {
        if (!metaWin)
            return;
        const match = /^sayri-glass-r([0-9]+(?:\\.[0-9]+)?)$/.exec(metaWin.get_title() || '');
        if (match)
            glass.setCornerRadius(parseFloat(match[1]));
    }

'''
    anchor = "    _setupWindow(windowActor) {"
    if anchor not in src:
        raise SystemExit("cannot find _setupWindow() to patch")
    src = src.replace(anchor, helper + anchor, 1)

    update_anchor = """        for (const state of this._states.values())
            this._applyAppearance(state.glass, state.profile);"""
    update_patch = """        for (const state of this._states.values()) {
            this._applyAppearance(state.glass, state.profile);
            this._applySayriRadius(state.glass, state.windowActor.get_meta_window());
        }"""
    if update_anchor not in src:
        raise SystemExit("cannot find _updateEffectParams() loop to patch")
    src = src.replace(update_anchor, update_patch, 1)

    setup_anchor = "        this._applyAppearance(glass, profile);"
    if setup_anchor not in src:
        raise SystemExit("cannot find _setupWindow() appearance call to patch")
    src = src.replace(
        setup_anchor,
        setup_anchor
        + "\n        this._applySayriRadius(glass, windowActor.get_meta_window());",
        1,
    )
    changed = True

if changed:
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(src)
    print(f"patched: {path}")
else:
    print(f"already compatible: {path}")
PY
    echo
    echo "Reload the extension so GNOME Shell re-reads the JavaScript:"
    echo "  gnome-extensions disable $UUID && gnome-extensions enable $UUID"
    ;;

  off)
    backup="$file.sayri-bak"
    if [[ ! -f "$backup" ]]; then
      echo "No backup found at $backup; nothing to restore." >&2
      exit 1
    fi
    if [[ ! -w "$file" ]]; then
      echo "Cannot write $file. Try:  sudo $0 off" >&2
      exit 1
    fi
    cp -a "$backup" "$file"
    echo "restored: $file"
    echo
    echo "Reload the extension:"
    echo "  gnome-extensions disable $UUID && gnome-extensions enable $UUID"
    ;;

  *)
    echo "Usage: $0 {status|on|off}" >&2
    exit 2
    ;;
esac
