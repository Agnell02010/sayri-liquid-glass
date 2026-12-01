#!/usr/bin/env bash
# Esegue la demo con il log del jelly attivo.
# Uso:  ~/.local/share/gtk-jelly-demo/debug-demo.sh
# Fai UN drag su un pallino (un paio di secondi), poi chiudi la finestra.
# Il log finisce in debug.log, accanto a questo script.
set -u

DIR="$(cd "$(dirname "$0")" && pwd)"
LOG="$DIR/debug.log"

: > "$LOG"
echo "Scrivo il log in: $LOG"
echo "Ora fai UN drag su un pallino del semaforo, poi chiudi la finestra."

cd "$DIR" || exit 1
PULSAR_DEBUG=1 ./pulsar-jelly-demo > /dev/null 2>> "$LOG"

echo
echo "Fatto. Righe di log: $(grep -c '^DOT' "$LOG" 2>/dev/null || echo 0)"
