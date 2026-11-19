#!/usr/bin/env bash
# Publica o site na VPS: envia o código, instala dependências, compila e reinicia.
# Uso (Git Bash, na raiz do projeto):  bash scripts/deploy.sh
# O .env.production do servidor NÃO é sobrescrito.
set -euo pipefail
HOST="${DEPLOY_HOST:-root@187.53.103.37}"
DIR="${DEPLOY_DIR:-/root/gcf-tech-site}"
cd "$(dirname "$0")/.."

echo "→ Verificando build local..."
npx tsc --noEmit

echo "→ Enviando código para $HOST:$DIR ..."
tar --exclude=node_modules --exclude=.next --exclude=LOGO-GCF-TECH --exclude=logo-gcf.png \
    --exclude='*.tsbuildinfo' --exclude=next-env.d.ts --exclude='.env*' --exclude=.git \
    -czf - . | ssh "$HOST" "mkdir -p $DIR && tar -xzf - -C $DIR && chown -R root:root $DIR"

echo "→ Instalando dependências e compilando no servidor..."
ssh "$HOST" "cd $DIR && npm ci --no-audit --no-fund --loglevel=error && NEXT_TELEMETRY_DISABLED=1 npx next build"

echo "→ Reiniciando..."
ssh "$HOST" "cd $DIR && (pm2 describe gcf-tech-site >/dev/null 2>&1 && pm2 restart gcf-tech-site --update-env || pm2 start ecosystem.config.cjs) && pm2 save >/dev/null"

sleep 3
code=$(curl -s -o /dev/null -w "%{http_code}" https://gcftech.cloud/)
echo "✓ Publicado. https://gcftech.cloud respondeu $code"
