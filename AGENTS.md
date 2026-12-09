## Padrão de blindagem antes da entrega (OBRIGATÓRIO)

Antes de abrir/atualizar um PR ou dizer que terminou, rode este checklist e cole o relatório no PR.

### Segurança
- Nenhum segredo (API key, token, .env, senha) no código do frontend nem commitado. Use variáveis de ambiente do servidor/host.
- Rode `npm audit --omit=dev` (se houver package.json) e corrija falhas high/critical.
- Formulários: validar e sanitizar toda entrada; escapar saída; nunca usar innerHTML com dado do usuário; proteger contra spam (honeypot/captcha).
- Links externos com target="_blank" devem ter rel="noopener noreferrer".
- HTTPS; sem conteúdo misto (http://).
- Cabeçalhos de segurança (CSP, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors): Vercel -> vercel.json; Hostinger -> .htaccess. GitHub Pages não suporta headers: usar <meta http-equiv="Content-Security-Policy"> quando fizer sentido.
- LGPD: aviso de cookies/dados pessoais quando houver coleta.

### Bugs
- Build e lint passam. Console do navegador sem erros (desktop e mobile 375px).
- Imagens com alt. Página 404 existe.

### Navegação / UX
- Rode um link-checker (ex.: npx lychee . ou npx linkinator <url>) e corrija links quebrados.
- Teste menu, âncoras #secao, menu mobile, botões WhatsApp/Instagram/mailto/tel.
- Envie o formulário em teste e confira mensagens de sucesso e de erro.
- Rode um smoke test Playwright dos fluxos principais (desktop + mobile).
- Rode Lighthouse (npx lighthouse <url>) e busque >= 90 em Performance, Acessibilidade, Boas práticas e SEO, também no link publicado.

### Relatório final (no PR)
Liste cada item com OK / FALHOU / N/A e o que foi corrigido. Se algo falhar e não puder ser corrigido, explique o motivo. Não declare o projeto pronto com item FALHOU.
