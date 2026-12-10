#!/usr/bin/env bash
# Uruchamia aplikacje z rozpakowanego obrazu na emulowanym CPU Intel Westmere
# (bez AVX/AVX2, jak Acer Aspire 7741). Uzycie: cpu-probe.sh ROOTFS RODZAJ
set -euo pipefail
R=$1
KIND=$2
Q=(qemu-x86_64 -cpu Westmere -L "$R")

# Kontrola: emulator musi zabic program z instrukcja AVX2.
printf 'int main(void){__asm__ volatile("vpxor %%ymm0,%%ymm0,%%ymm0");return 0;}\n' > /tmp/avx.c
gcc /tmp/avx.c -o /tmp/avx
if qemu-x86_64 -cpu Westmere /tmp/avx 2>/dev/null; then echo "BLAD: QEMU nie blokuje AVX2"; exit 1; fi
echo "kontrola OK: instrukcja AVX2 zablokowana"

wait_http() {
  for _ in $(seq 1 90); do
    if curl -fsS -o /dev/null "$1"; then echo "OK: $1"; return 0; fi
    sleep 2
  done
  echo "BLAD: brak odpowiedzi z $1"; return 1
}

case "$KIND" in
  signalsend)
    cd "$R/app"
    PORT=5200 DATABASE_PATH=/tmp/cpu-probe.db DEMO_MODE=true NODE_ENV=production \
      "${Q[@]}" "$R/usr/local/bin/node" src/server.js > /tmp/app.log 2>&1 &
    trap 'kill $! 2>/dev/null || true; tail -5 /tmp/app.log' EXIT
    wait_http http://127.0.0.1:5200/api/health ;;
  osk)
    cd "$R/app"
    OSK_SECRET=$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n') \
    OSK_PII_KEY=$(head -c 32 /dev/urandom | od -An -tx1 | tr -d ' \n') \
    HOST=127.0.0.1 PORT=4102 NODE_ENV=production \
      "${Q[@]}" "$R/usr/local/bin/node" --import tsx server/index.ts > /tmp/app.log 2>&1 &
    trap 'kill $! 2>/dev/null || true; tail -5 /tmp/app.log' EXIT
    wait_http http://127.0.0.1:4102/api/health ;;
  nginx)
    "${Q[@]}" "$R/usr/sbin/nginx" -g 'daemon off;' > /tmp/app.log 2>&1 &
    trap 'kill $! 2>/dev/null || true; tail -5 /tmp/app.log' EXIT
    wait_http http://127.0.0.1:8080/ ;;
  node)
    cd "$R/app"
    PORT=8080 EPAPUG_VERSUS_DATA_MODE=demo \
      "${Q[@]}" "$R/usr/local/bin/node" server/deploy/fleet/server.js > /tmp/app.log 2>&1 &
    trap 'kill $! 2>/dev/null || true; tail -5 /tmp/app.log' EXIT
    wait_http http://127.0.0.1:8080/api/assistant/status ;;
  caddy)
    "${Q[@]}" "$R/usr/bin/caddy" version ;;
  *) echo "nieznany rodzaj: $KIND"; exit 2 ;;
esac
