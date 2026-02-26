# Guia de Deploy - Proposta Dra. Thieni

Para hospedar o site no seu subdomínio `drathienikaefer.tudoeleve.com.br`, a melhor opção para Next.js é a **Vercel**.

### 1. Preparação Local (Build Test)
Antes de subir, garanta que o site está compilando perfeitamente:
1. Abra o terminal na pasta `eleve-app`.
2. Rode: `npm run build`.
3. Se terminar com sucesso, o código está pronto.

### 2. Subir para o GitHub
A Vercel precisa ler seu código do GitHub para automatizar as atualizações.
1. Crie um repositório no seu GitHub.
2. Siga os comandos de "Push an existing repository" que o GitHub mostrar, focando na pasta `eleve-app`.

### 3. Configuração na Vercel
1. Acesse [vercel.com](https://vercel.com) e conecte seu GitHub.
2. Importe o projeto da Proposta.
3. Após o deploy inicial, vá em **Settings > Domains**.
4. Adicione `drathienikaefer.tudoeleve.com.br`.

### 4. Apontamento de DNS (O Pulo do Gato)
No provedor onde você gerencia o domínio `tudoeleve.com.br` (ex: Hostinger, Cloudflare):
1. Adicione um registro **CNAME**.
2. **Nome/Host:** `drathienikaefer`
3. **Valor/Destino:** `cname.vercel-dns.com`
4. Salve e aguarde a propagação (geralmente alguns minutos).

---
**Dica:** Como o site usa imagens na pasta `public/src`, garanta que essa pasta foi incluída no seu commit!
