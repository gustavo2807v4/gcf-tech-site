# GCF Tech — Site institucional

Site da GCF Tech, minha agência de sites, sistemas, IA e automação: landing page com formulário de contato (Resend), SEO, imagem de compartilhamento gerada no servidor e deploy em VPS própria.

🔗 **[Ver no ar: gcftech.cloud](https://gcftech.cloud)**

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide Icons

## Rodando

```bash
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
```

## Configuração (`.env.local`)

| Variável | Para quê |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio final — usado em canonical, Open Graph, sitemap e robots |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Só números, com DDI (ex.: `55119...`). Ativa botões de WhatsApp e o botão flutuante |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail exibido no contato e no rodapé |
| `NEXT_PUBLIC_INSTAGRAM_URL` | URL completa do perfil |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Envio do formulário por e-mail via [Resend](https://resend.com) |
| `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_TOKEN` | Alternativa: envia o pedido em JSON para n8n, Make, Zapier, CRM etc. |
| `NEXT_PUBLIC_UMAMI_SRC`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Estatísticas de visitas (Umami em stats.gcftech.cloud). Registra visitas e os eventos `clique-whatsapp`, `clique-instagram`, `clique-email` e `orcamento-enviado` |

Contatos não preenchidos **não aparecem** no site. Sem WhatsApp, "Fale com um especialista" leva ao formulário.
As variáveis `NEXT_PUBLIC_*` são aplicadas no build — refaça o build após alterá-las.

## Formulário de orçamento

`POST /api/contact` valida os dados (mesmas regras do front, em `src/lib/lead.ts`), tem honeypot anti-spam e rate limit
(5 envios / 10 min por IP, em memória). Envia por Resend e/ou webhook. **Sem nenhum canal configurado, responde 503** e o
formulário avisa o visitante — nada é simulado.

Payload do webhook:
```json
{ "source": "site-gcf-tech", "createdAt": "ISO", "name": "", "company": "", "contact": "", "service": "", "message": "" }
```

## Onde editar conteúdo

- `src/config/site.ts` — nome, slogan, descrição, menu, mensagem padrão do WhatsApp
- `src/content/services.ts` — cards de Soluções (também alimenta o rodapé e o select do formulário)
- `src/content/projects.ts` — portfólio. Para um novo projeto, adicione um objeto ao array. Use `visual: { kind: "image", src: "/projetos/arquivo.png", alt, width, height }` para capturas reais de tela.
- `src/components/sections/*` — seções da página

## Logotipo

`public/brand/*.png` foram recortados do arquivo original `LOGO-GCF-TECH/LOGO GCF TECH.jpg`, sem alterar forma ou cor;
o fundo preto foi convertido em transparência (alfa derivado da luminância) para integrar ao tema escuro.
`src/app/icon.png` / `apple-icon.png` usam o símbolo "GCF" do mesmo arquivo. Se houver uma versão vetorial (SVG) ou PNG
transparente oficial do logo, basta substituir esses arquivos.
