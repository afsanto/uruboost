# Deploy na Vercel - Uruboost Landing Page

## Método 1: Deploy via Interface Web da Vercel (Recomendado)

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em "Add New..." → "Project"
3. Clique em "Import Git Repository" ou faça upload direto da pasta
4. Se fizer upload, arraste a pasta `uruboost-landing` completa
5. Configure o projeto:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (deixe como está)
   - **Build Command**: `cd client && npm install && npm run build`
   - **Output Directory**: `client/dist`
   - **Install Command**: `cd client && npm install`
6. Clique em "Deploy"

## Método 2: Deploy via CLI

```bash
# 1. Instale a CLI da Vercel (se ainda não tiver)
npm i -g vercel

# 2. Entre na pasta do projeto
cd uruboost-landing

# 3. Faça login na Vercel
vercel login

# 4. Deploy
vercel --prod
```

## Método 3: Deploy via GitHub

1. Crie um repositório no GitHub
2. Faça push do código:
```bash
cd uruboost-landing
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/uruboost-landing.git
git push -u origin main
```
3. Na Vercel, clique em "Import Git Repository"
4. Selecione o repositório que você criou
5. Use as mesmas configurações do Método 1

## Configurações Importantes

O arquivo `vercel.json` já está configurado com:
- Build command correto para o projeto Vite
- Output directory apontando para `client/dist`
- Rewrites para SPA (Single Page Application)

## Solução de Problemas

Se o deploy falhar:

1. **Erro de build**: Verifique se o `package.json` está em `client/package.json`
2. **Página em branco**: Verifique se o output directory está correto (`client/dist`)
3. **Rotas não funcionam**: O `vercel.json` já tem os rewrites configurados

## Domínio Personalizado

Após o deploy:
1. Vá em Settings → Domains
2. Adicione seu domínio personalizado
3. Configure os DNS conforme instruções da Vercel
