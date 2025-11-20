# 🔥 Uruboost Landing Page

Landing page persuasiva e dinâmica para o produto **Uruboost** - suplemento natural que aumenta energia, libido e disposição.

## 🎨 Características

- **Design energético** com tema escuro (vermelho, preto, dourado)
- **Animações suaves** ativadas por scroll
- **Rolagem infinita** (long scroll) com progressão lógica
- **Depoimentos reais** estilo WhatsApp
- **Dados científicos** com infográficos animados
- **Contador regressivo** para criar urgência
- **Totalmente responsivo** (desktop e mobile)
- **Otimizado para conversão** com múltiplos CTAs

## 🚀 Deploy Rápido

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SEU-USUARIO/uruboost-landing)

1. Clique no botão acima
2. Conecte sua conta GitHub
3. Configure:
   - **Build Command:** `cd client && npm install && npm run build`
   - **Output Directory:** `client/dist`
4. Deploy!

### Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/SEU-USUARIO/uruboost-landing)

## 💻 Desenvolvimento Local

```bash
# 1. Clone o repositório
git clone https://github.com/SEU-USUARIO/uruboost-landing.git
cd uruboost-landing

# 2. Instale as dependências
cd client
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev

# 4. Abra no navegador
# http://localhost:5173
```

## 📦 Build para Produção

```bash
cd client
npm run build
```

Os arquivos otimizados estarão em `client/dist/`

## 🛠️ Tecnologias

- **React 19** - Framework JavaScript
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS 4** - Estilização utility-first
- **shadcn/ui** - Componentes UI modernos
- **Lucide React** - Ícones
- **Wouter** - Roteamento leve

## 📁 Estrutura do Projeto

```
uruboost-landing/
├── client/
│   ├── public/          # Assets estáticos (imagens, vídeos)
│   ├── src/
│   │   ├── components/  # Componentes reutilizáveis
│   │   ├── pages/       # Páginas da aplicação
│   │   ├── contexts/    # React contexts
│   │   ├── hooks/       # Custom hooks
│   │   ├── lib/         # Utilitários
│   │   ├── App.tsx      # Componente raiz
│   │   └── main.tsx     # Entry point
│   ├── package.json
│   └── vite.config.ts
├── vercel.json          # Configuração Vercel
└── README.md
```

## 🎯 Funcionalidades

### Blocos da Landing Page

1. **Impacto Inicial** - Título persuasivo com CTA
2. **Apresentação do Produto** - Vídeo/imagem com descrição
3. **Para Quem É** - Identificação do público-alvo
4. **Ativos Naturais** - Ingredientes com benefícios
5. **Depoimentos** - Mensagens estilo WhatsApp
6. **Dados Científicos** - Estatísticas e pesquisas
7. **Qualidade de Vida** - Transformação emocional
8. **Oferta Especial** - Preço com urgência
9. **CTA Final** - Direcionamento para compra

### CTAs Implementados

Todos os botões direcionam para: `https://www.urubulabz.com.br/uruboost-60-caps`

- 🔥 COMECE AGORA
- 🔥 GARANTIR MEU URUBOOST AGORA
- 👉 COMPRAR AGORA — LOJA OFICIAL
- 🔥 Quero meu Uruboost agora (botão fixo)

## 🎨 Customização

### Alterar Cores

Edite `client/src/index.css`:

```css
:root {
  --primary: oklch(0.55 0.25 25); /* Vermelho */
  --secondary: oklch(0.75 0.15 85); /* Dourado */
}
```

### Alterar Preços

Edite `client/src/pages/Home.tsx` e busque por:
- `R$ 99,90` (preço original)
- `R$ 49,90` (preço promocional)
- `R$ 50,00` (economia)

### Alterar Link de Compra

Edite a função `handleCTAClick` em `client/src/pages/Home.tsx`:

```typescript
const handleCTAClick = () => {
  window.open("SEU_LINK_AQUI", "_blank");
};
```

## 📊 Analytics (Opcional)

### Google Analytics

Adicione no `client/index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Meta Pixel

Adicione no `client/index.html`:

```html
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'SEU_PIXEL_ID');
fbq('track', 'PageView');
</script>
```

## 🐛 Solução de Problemas

### Imagens não carregam

Verifique se os arquivos estão em `client/public/` e sem caracteres especiais nos nomes.

### Botões não funcionam

Abra o console (F12) e verifique erros JavaScript.

### Build falha

```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📄 Licença

Este projeto foi desenvolvido para uso comercial do produto Uruboost.

## 👤 Autor

Desenvolvido para **Urubulabz**
- Website: [urubulabz.com.br](https://www.urubulabz.com.br)
- Produto: [Uruboost 60 Cápsulas](https://www.urubulabz.com.br/uruboost-60-caps)

## 📞 Suporte

Para dúvidas sobre o produto, entre em contato:
- WhatsApp: +55 16 99644-7540

---

**Feito com ❤️ e 🔥 para impulsionar vendas do Uruboost**
