#!/usr/bin/env bash
# Grava a RESEND_API_KEY no .env.production sem exibi-la e reinicia o site.
set -euo pipefail
ENV=/root/gcf-tech-site/.env.production
read -rsp "Cole a chave do Resend (começa com re_) e pressione Enter: " KEY; echo
[[ "$KEY" == re_* ]] || { echo "Chave inválida: deve começar com re_"; exit 1; }
touch "$ENV"; chmod 600 "$ENV"
grep -v "^RESEND_API_KEY=" "$ENV" > "$ENV.tmp" || true
echo "RESEND_API_KEY=$KEY" >> "$ENV.tmp"; mv "$ENV.tmp" "$ENV"; chmod 600 "$ENV"
pm2 restart gcf-tech-site --update-env >/dev/null && pm2 save >/dev/null
echo "Chave gravada e site reiniciado."
