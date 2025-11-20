# 🔧 Solução: Erro de Deploy na Vercel

## ❌ Problema

A Vercel está tentando executar o servidor Node.js (`server/index.ts`) quando deveria apenas servir os arquivos estáticos do React.

**Erro apresentado:**
```
// server/index.ts
import express from "express";
...
```

## ✅ Solução

O projeto já foi corrigido! Siga os passos abaixo para fazer o deploy correto:

---

## 📝 Passo a Passo

### Opção 1: Fazer Push das Correções (Recomendado)

Se você já fez upload no GitHub:

```bash
# 1. Baixe o projeto atualizado da Manus
# (Botão "Code" → "Download All Files")

# 2. Substitua os arquivos no seu repositório local
# Copie os arquivos baixados sobre os existentes

# 3. Faça commit das alterações
git add vercel.json .vercelignore
git commit -m "Fix: Corrigir configuração Vercel para projeto estático"
git push

# 4. A Vercel fará deploy automaticamente em 2-3 minutos
```

### Opção 2: Reconfigurar na Interface da Vercel

1. Acesse o [Dashboard da Vercel](https://vercel.com/dashboard)
2. Clique no projeto `uruboost-landing`
3. Vá em **Settings** → **General**
4. Role até **Build & Development Settings**
5. Configure:
   - **Framework Preset:** `Other`
   - **Build Command:** `cd client && npm install && npm run build`
   - **Output Directory:** `client/dist`
   - **Install Command:** `npm install --prefix client`
6. Clique em **Save**
7. Vá em **Deployments** → clique nos 3 pontinhos do último deploy → **Redeploy**

### Opção 3: Deletar e Reimportar

1. Acesse o [Dashboard da Vercel](https://vercel.com/dashboard)
2. Clique no projeto `uruboost-landing`
3. Vá em **Settings** → **General** → role até o final
4. Clique em **Delete Project** (confirme)
5. Volte para o dashboard e clique em **Add New... → Project**
6. Importe novamente do GitHub
7. Configure conforme **Opção 2** acima
8. Clique em **Deploy**

---

## 🎯 Configuração Correta do vercel.json

O arquivo `vercel.json` atualizado está assim:

```json
{
  "version": 2,
  "buildCommand": "cd client && npm install && npm run build",
  "outputDirectory": "client/dist",
  "installCommand": "npm install --prefix client",
  "framework": null,
  "routes": [
    {
      "src": "/assets/(.*)",
      "dest": "/assets/$1"
    },
    {
      "src": "/(.*\\.(js|css|png|jpg|jpeg|gif|svg|ico|webp|mp4|webm|json))",
      "dest": "/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

**Mudanças principais:**
- ✅ Adicionado `"version": 2`
- ✅ Mudado `rewrites` para `routes` (mais explícito)
- ✅ Adicionado rotas específicas para assets
- ✅ Mantido `framework: null` para evitar detecção automática incorreta

---

## 🔍 Verificação do .vercelignore

O arquivo `.vercelignore` está correto e exclui a pasta `server`:

```
node_modules
.git
.env
.env.local
server          ← Exclui pasta server
shared          ← Exclui pasta shared
*.log
.DS_Store
```

---

## 🧪 Testar Build Localmente (Opcional)

Antes de fazer deploy, você pode testar o build localmente:

```bash
# 1. Entre na pasta do projeto
cd uruboost-landing

# 2. Entre na pasta client
cd client

# 3. Instale dependências
npm install

# 4. Faça o build
npm run build

# 5. Teste o build localmente
npm run preview
```

Se o comando `npm run build` funcionar sem erros, o deploy na Vercel também funcionará!

---

## ✨ Resultado Esperado

Após seguir os passos, você verá:

1. ✅ Build concluído com sucesso
2. ✅ Deploy finalizado em 2-5 minutos
3. ✅ URL do site funcionando: `uruboost-landing.vercel.app`
4. ✅ Todas as imagens, vídeos e animações carregando
5. ✅ Botões direcionando para a loja oficial

---

## 🆘 Ainda com Erro?

### Erro: "Command failed"

**Solução:** Verifique se o `package.json` está dentro da pasta `client/`

```bash
ls client/package.json  # Deve existir
```

### Erro: "Output directory not found"

**Solução:** Certifique-se que o build está gerando em `client/dist`:

```bash
cd client
npm run build
ls dist/index.html  # Deve existir
```

### Erro: "Module not found"

**Solução:** Limpe o cache e reinstale:

```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📞 Suporte

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Vercel Support:** [vercel.com/support](https://vercel.com/support)
- **Community:** [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

---

## ✅ Checklist Final

Antes de fazer deploy, confirme:

- [ ] Arquivo `vercel.json` atualizado (com `version: 2` e `routes`)
- [ ] Arquivo `.vercelignore` contém `server` e `shared`
- [ ] Pasta `client/` contém `package.json` e `vite.config.ts`
- [ ] Build local funciona: `cd client && npm run build`
- [ ] Repositório GitHub está atualizado com as correções

---

**Pronto! Seu deploy deve funcionar perfeitamente agora! 🎉**
