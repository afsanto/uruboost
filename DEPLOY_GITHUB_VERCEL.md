# 🚀 Guia Completo: Deploy Uruboost Landing Page via GitHub + Vercel

Este guia detalha o processo completo para fazer upload do código para o GitHub e deploy na Vercel.

---

## 📋 Pré-requisitos

- Conta no [GitHub](https://github.com)
- Conta na [Vercel](https://vercel.com)
- Git instalado no seu computador (ou use GitHub Desktop)

---

## 🗂️ Passo 1: Baixar o Código do Projeto

1. No painel da Manus, clique no botão **"Code"** (canto superior direito)
2. Clique em **"Download All Files"**
3. Extraia o arquivo ZIP baixado em uma pasta no seu computador
4. Você terá a pasta `uruboost-landing` com toda a estrutura do projeto

---

## 📤 Passo 2: Criar Repositório no GitHub

### Opção A: Via Interface Web do GitHub (Mais Fácil)

1. Acesse [github.com/new](https://github.com/new)
2. Preencha os campos:
   - **Repository name:** `uruboost-landing` (ou outro nome de sua preferência)
   - **Description:** "Landing page do produto Uruboost"
   - **Visibility:** Public ou Private (sua escolha)
   - **NÃO marque** "Initialize this repository with a README"
3. Clique em **"Create repository"**
4. **Guarde a URL do repositório** que aparecerá (exemplo: `https://github.com/seu-usuario/uruboost-landing.git`)

### Opção B: Via GitHub Desktop (Alternativa Sem Terminal)

1. Baixe e instale [GitHub Desktop](https://desktop.github.com/)
2. Faça login com sua conta GitHub
3. Clique em **File → Add Local Repository**
4. Selecione a pasta `uruboost-landing` extraída
5. Clique em **"Publish repository"**
6. Escolha nome, descrição e visibilidade
7. Clique em **"Publish Repository"**
8. **Pule para o Passo 3** (GitHub Desktop faz o upload automaticamente)

---

## 💻 Passo 3: Upload do Código para o GitHub (Via Terminal)

**Se você usou GitHub Desktop, pule esta etapa!**

Abra o terminal/prompt de comando na pasta `uruboost-landing` e execute:

```bash
# 1. Inicializar repositório Git
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Fazer o primeiro commit
git commit -m "Initial commit - Uruboost landing page"

# 4. Adicionar o repositório remoto (substitua pela SUA URL do GitHub)
git remote add origin https://github.com/SEU-USUARIO/uruboost-landing.git

# 5. Renomear branch para main (se necessário)
git branch -M main

# 6. Fazer push para o GitHub
git push -u origin main
```

**Importante:** Substitua `SEU-USUARIO` pela sua conta do GitHub!

Se pedir autenticação:
- **Username:** seu usuário do GitHub
- **Password:** use um [Personal Access Token](https://github.com/settings/tokens) (não a senha da conta)

---

## 🌐 Passo 4: Deploy na Vercel

### Método 1: Importar do GitHub (Recomendado)

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New..." → Project"**
3. Na seção **"Import Git Repository"**, clique em **"Continue with GitHub"**
4. Autorize a Vercel a acessar seus repositórios (se solicitado)
5. Encontre o repositório `uruboost-landing` e clique em **"Import"**
6. **Configure o projeto:**
   - **Framework Preset:** Vite
   - **Root Directory:** `./` (deixe como está)
   - **Build Command:** `cd client && npm install && npm run build`
   - **Output Directory:** `client/dist`
   - **Install Command:** `cd client && npm install`
7. Clique em **"Deploy"**
8. Aguarde 2-5 minutos até o deploy finalizar

### Método 2: Via Vercel CLI (Alternativa)

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Fazer login
vercel login

# 3. Na pasta do projeto, executar
vercel --prod
```

---

## ✅ Passo 5: Verificar Deploy

Após o deploy finalizar:

1. A Vercel mostrará a URL do seu site (exemplo: `uruboost-landing.vercel.app`)
2. Clique na URL para abrir e testar
3. Verifique se:
   - ✅ Todas as imagens carregam
   - ✅ Animações funcionam
   - ✅ Botões direcionam para `https://www.urubulabz.com.br/uruboost-60-caps`
   - ✅ Contador regressivo funciona
   - ✅ Site é responsivo no mobile

---

## 🌍 Passo 6: Conectar Domínio Personalizado (Opcional)

Para usar `urubulabz.com.br`:

1. No painel da Vercel, clique no projeto `uruboost-landing`
2. Vá em **Settings → Domains**
3. Clique em **"Add"**
4. Digite `urubulabz.com.br` (ou `uruboost.urubulabz.com.br` para subdomínio)
5. A Vercel mostrará os registros DNS necessários
6. Acesse o painel da **Hostinger** (onde seu domínio está registrado)
7. Vá em **Domínios → Gerenciar → DNS/Nameservers**
8. Adicione os registros conforme instruído pela Vercel:
   - **Tipo A:** `@` → IP fornecido pela Vercel
   - **Tipo CNAME:** `www` → `cname.vercel-dns.com`
9. Aguarde 5-60 minutos para propagação DNS
10. A Vercel configurará SSL automaticamente

---

## 🔄 Atualizações Futuras

Sempre que quiser atualizar o site:

### Via GitHub Desktop:
1. Faça as alterações nos arquivos
2. Abra GitHub Desktop
3. Escreva uma mensagem de commit
4. Clique em **"Commit to main"**
5. Clique em **"Push origin"**
6. A Vercel fará deploy automaticamente em 2-3 minutos

### Via Terminal:
```bash
git add .
git commit -m "Descrição das alterações"
git push
```

A Vercel detecta automaticamente mudanças no GitHub e faz deploy!

---

## 🆘 Solução de Problemas

### Erro: "Build failed"
- Verifique se o `vercel.json` está na raiz do projeto
- Confirme que a pasta `client` existe
- Tente fazer build local: `cd client && npm install && npm run build`

### Imagens não carregam
- Verifique se a pasta `client/public` tem todas as imagens
- Confirme que os nomes dos arquivos não têm acentos ou caracteres especiais

### Botões não funcionam
- Abra o console do navegador (F12) e veja se há erros JavaScript
- Verifique se o link `https://www.urubulabz.com.br/uruboost-60-caps` está correto

### Deploy demora muito
- Primeiro deploy pode levar 5-10 minutos
- Deploys seguintes são mais rápidos (2-3 minutos)

---

## 📞 Suporte

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **GitHub Docs:** [docs.github.com](https://docs.github.com)
- **Vercel Support:** [vercel.com/support](https://vercel.com/support)

---

## ✨ Pronto!

Sua landing page do Uruboost está no ar! 🎉

**URLs importantes:**
- 🔗 Repositório GitHub: `https://github.com/SEU-USUARIO/uruboost-landing`
- 🌐 Site na Vercel: `uruboost-landing.vercel.app` (ou seu domínio personalizado)
- 📊 Dashboard Vercel: [vercel.com/dashboard](https://vercel.com/dashboard)

**Próximos passos sugeridos:**
- Adicionar Google Analytics para monitorar visitantes
- Configurar Meta Pixel para rastreamento de conversões
- Criar variações A/B para otimizar taxa de conversão
