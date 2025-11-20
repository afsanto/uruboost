# Configurar Domínio urubulabz.com.br

Você tem **3 opções** para usar seu domínio da Hostinger com a landing page:

---

## OPÇÃO 1: Conectar Domínio na Manus (MAIS FÁCIL) ⭐

Se você publicou o site aqui na Manus, pode conectar seu domínio diretamente:

### Passo a Passo:

1. **Na Interface da Manus:**
   - Clique no ícone de engrenagem (⚙️) no canto superior direito
   - Vá em **Settings** → **Domains**
   - Clique em "Add Domain"
   - Digite: `urubulabz.com.br`
   - A Manus vai mostrar os registros DNS que você precisa configurar

2. **Na Hostinger:**
   - Faça login em [hostinger.com.br](https://hostinger.com.br)
   - Vá em **Domínios** → **urubulabz.com.br** → **DNS / Nameservers**
   - Clique em **Gerenciar DNS**
   - Adicione os registros que a Manus forneceu:
     - **Tipo A**: aponte para o IP fornecido pela Manus
     - **Tipo CNAME**: `www` apontando para o domínio fornecido

3. **Aguarde a Propagação:**
   - Pode levar de 5 minutos a 48 horas
   - Geralmente funciona em 15-30 minutos

---

## OPÇÃO 2: Conectar Domínio na Vercel

Se você fez deploy na Vercel:

### Passo a Passo:

1. **Na Vercel:**
   - Acesse seu projeto na Vercel
   - Vá em **Settings** → **Domains**
   - Clique em "Add"
   - Digite: `urubulabz.com.br` e `www.urubulabz.com.br`
   - A Vercel vai mostrar os registros DNS necessários

2. **Na Hostinger:**
   - Acesse **Domínios** → **urubulabz.com.br** → **DNS**
   - Configure os registros conforme a Vercel instruir:
   
   **Para domínio raiz (urubulabz.com.br):**
   ```
   Tipo: A
   Nome: @
   Valor: 76.76.21.21
   ```

   **Para www:**
   ```
   Tipo: CNAME
   Nome: www
   Valor: cname.vercel-dns.com
   ```

3. **Verificar na Vercel:**
   - Volte na Vercel e clique em "Verify"
   - Aguarde a propagação DNS

---

## OPÇÃO 3: Hospedar na Própria Hostinger

Se preferir hospedar direto na Hostinger:

### Passo a Passo:

1. **Fazer Build do Projeto:**
   ```bash
   cd uruboost-landing/client
   npm install
   npm run build
   ```
   Isso cria a pasta `client/dist` com os arquivos estáticos

2. **Upload via FTP/File Manager:**
   - Acesse o **hPanel** da Hostinger
   - Vá em **Arquivos** → **Gerenciador de Arquivos**
   - Navegue até a pasta `public_html` do domínio urubulabz.com.br
   - **Delete** todos os arquivos antigos
   - **Faça upload** de TODO o conteúdo da pasta `client/dist`

3. **Configurar .htaccess (importante para SPA):**
   Crie um arquivo `.htaccess` na pasta `public_html` com:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

4. **Testar:**
   - Acesse `https://urubulabz.com.br`
   - O site deve carregar normalmente

---

## QUAL OPÇÃO ESCOLHER?

| Opção | Vantagens | Desvantagens |
|-------|-----------|--------------|
| **Manus** | Mais fácil, SSL automático, updates rápidos | Depende da plataforma Manus |
| **Vercel** | Performance excelente, CDN global, SSL grátis | Precisa fazer deploy na Vercel primeiro |
| **Hostinger** | Controle total, já tem a hospedagem | Precisa fazer upload manual a cada atualização |

---

## RECOMENDAÇÃO

**Para você:** Recomendo a **Opção 1 (Manus)** ou **Opção 2 (Vercel)** porque:
- ✅ SSL (HTTPS) automático e gratuito
- ✅ CDN global (site carrega rápido em qualquer lugar do mundo)
- ✅ Atualizações fáceis (basta republicar)
- ✅ Não precisa se preocupar com servidor

---

## PROBLEMAS COMUNS

**DNS não propaga:**
- Aguarde até 48h (geralmente 30 minutos)
- Limpe cache DNS: `ipconfig /flushdns` (Windows) ou `sudo dscacheutil -flushcache` (Mac)
- Teste em: https://dnschecker.org

**Certificado SSL não ativa:**
- Aguarde a propagação DNS completar
- Na Vercel/Manus, o SSL é automático após DNS configurado

**Site não carrega imagens:**
- Verifique se todas as imagens foram incluídas no build
- Confira os caminhos (devem ser `/images/...`)

---

## SUPORTE

- **Hostinger:** https://www.hostinger.com.br/tutoriais/
- **Vercel:** https://vercel.com/docs/concepts/projects/domains
- **Manus:** Configurações → Domains (interface)
