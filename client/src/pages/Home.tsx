import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TestimonialMessage } from "@/components/TestimonialMessage";
import { CountdownTimer } from "@/components/CountdownTimer";
import { StatCard } from "@/components/StatCard";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const productImages = [
    "/images/produto-1.jpg",
    "/images/produto-2.jpg",
    "/images/produto-3.jpg",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleCTAClick = () => {
    // Som de clique opcional
    const audio = new Audio("data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGWi77eefTRAMUKfj8LZjHAY4ktfzyn0tBSJ1xe/glEILElyx6OyrWBQLRp/h88BwIwUrgc/y2Ik2CBlou+3nn00QDFCn4/C2YxwGOJLX88p9LQUidcXv4JRCCxJcsejsq1gVC0af4fPAcCMFK4HP8tmJNggZaLvt559NEAxQp+PwtmMcBjiS1/PKfS0FInXF7+CUQgsRXLHo7KtYFQtGn+HzwHAjBSuBz/LZiTYIGWi77eefTRAMUKfj8LZjHAY4ktfzyn0tBSJ1xe/glEILEVyx6OyrWBULRp/h88BwIwUrgc/y2Yk2CBlou+3nn00QDFCn4/C2YxwGOJLX88p9LQUidcXv4JRCCxFcsejsq1gVC0af4fPAcCMFK4HP8tmJNggZaLvt559NEAxQp+PwtmMcBjiS1/PKfS0FInXF7+CUQgsRXLHo7KtYFQtGn+HzwHAjBSuBz/LZiTYIGWi77eefTRAMUKfj8LZjHAY4ktfzyn0tBSJ1xe/glEILEVyx6OyrWBULRp/h88BwIwUrgc/y2Yk2CBlou+3nn00QDFCn4/C2YxwGOJLX88p9LQUidcXv4JRCCxFcsejsq1gVC0af4fPAcCMFK4HP8tmJNggZaLvt559NEAxQp+PwtmMcBjiS1/PKfS0FInXF7+CUQgsRXLHo7KtYFQtGn+HzwHAjBSuBz/LZiTYIGWi77eefTRAMUKfj8LZjHAY4ktfzyn0tBSJ1xe/glEILEVyx6OyrWBULRp/h88BwIwUrgc/y2Yk2CBlou+3nn00QDFCn4/C2YxwGOJLX88p9LQUidcXv4JRCCxFcsejsq1gVC0af4fPAcCMFK4HP8tmJNggZaLvt559NEAxQp+PwtmMcBjiS1/PKfS0FInXF7+CUQgsRXLHo7KtYFQtGn+HzwHAjBSuBz/LZiTYIGWi77eefTRAMUKfj8LZjHAY4ktfzyn0tBQ==");
    audio.volume = 0.3;
    audio.play().catch(() => {});
    
    window.open("https://wa.me/", "_blank");
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Bloco 1 - Impacto Inicial */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background animado com parallax */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-black via-red-950/20 to-black"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        >
          <div className="absolute inset-0 opacity-30">
            <div 
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"
              style={{
                transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.15}px)`,
              }}
            ></div>
            <div 
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"
              style={{
                transform: `translate(-${scrollY * 0.1}px, -${scrollY * 0.15}px)`,
              }}
            ></div>
          </div>
        </div>

        {/* Partículas flutuantes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Conteúdo Hero */}
        <div className="relative z-10 container text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="block text-foreground mb-2">
              Sente que sua energia, libido
            </span>
            <span className="block text-foreground">
              e disposição já não são
            </span>
            <span className="block text-primary mt-2 text-6xl md:text-8xl drop-shadow-[0_0_30px_rgba(239,68,68,0.5)]">
              mais as mesmas?
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in-up delay-200">
            Conheça o <span className="text-secondary font-bold">Uruboost</span> — o suplemento que{" "}
            <span className="text-primary font-semibold">reacende o fogo</span>, a força e o foco.
          </p>

          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-12 py-6 rounded-full animate-pulse-glow animate-fade-in-up delay-400 transform hover:scale-110 transition-transform duration-300"
          >
            🔥 COMECE AGORA
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Bloco 2 - O Produto */}
      <section className="relative py-24 bg-gradient-to-b from-black via-card to-black">
        <div className="container">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Imagem do produto com rotação */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500 animate-pulse"></div>
                
                {productImages.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={`Uruboost Produto ${index + 1}`}
                    className={`relative z-10 w-full rounded-3xl shadow-2xl transition-all duration-1000 ${
                      index === currentImageIndex
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 absolute inset-0"
                    }`}
                  />
                ))}
              </div>

              {/* Descrição */}
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                  <span className="text-secondary">Uruboost</span> combina ativos naturais
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Uma fórmula pensada para <span className="text-primary font-semibold">homens e mulheres</span> que estimula{" "}
                  <span className="text-secondary font-semibold">testosterona</span>,{" "}
                  <span className="text-primary font-semibold">energia</span> e{" "}
                  <span className="text-secondary font-semibold">libido</span>.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  {[
                    { icon: "💪", text: "Força e Performance" },
                    { icon: "⚡", text: "Energia Explosiva" },
                    { icon: "🔥", text: "Libido Elevada" },
                    { icon: "🎯", text: "Foco Mental" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 cursor-pointer transform hover:scale-105"
                    >
                      <div className="text-3xl mb-2">{item.icon}</div>
                      <div className="text-sm text-muted-foreground">{item.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bloco 3 - Para Quem É */}
      <section className="relative py-24 bg-gradient-to-b from-black via-muted/10 to-black">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              <span className="text-primary">Para quem</span> é o Uruboost?
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                text: "Pra quem acorda cansado",
                image: "/images/pessoa-1.jpg",
              },
              {
                text: "Pra quem perdeu o gás na academia",
                image: "/images/pessoa-2.jpg",
              },
              {
                text: "Pra quem quer voltar a impressionar",
                image: "/images/pessoa-3.jpg",
              },
              {
                text: "Pra quem quer sentir o fogo de novo",
                image: "/images/pessoa-4.jpg",
              },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="group relative overflow-hidden rounded-2xl h-64 cursor-pointer">
                  <img
                    src={item.image}
                    alt={item.text}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent group-hover:from-primary/90 group-hover:via-primary/50 transition-all duration-500"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-2xl font-bold text-foreground group-hover:text-primary-foreground transition-colors">
                      {item.text}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bloco 4 - Os Ativos */}
      <section className="relative py-24 bg-gradient-to-b from-black via-card/30 to-black">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Ativos <span className="text-secondary">Poderosos</span>
            </h2>
            <p className="text-center text-muted-foreground mb-16 text-lg">
              Ingredientes naturais com comprovação científica
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Feno Grego",
                benefit: "Aumenta testosterona",
                icon: "🌿",
                color: "from-green-600/20 to-green-900/20",
              },
              {
                name: "Boro",
                benefit: "Melhora performance e força",
                icon: "💎",
                color: "from-blue-600/20 to-blue-900/20",
              },
              {
                name: "Zinco",
                benefit: "Essencial para libido e imunidade",
                icon: "⚡",
                color: "from-yellow-600/20 to-yellow-900/20",
              },
              {
                name: "Cafeína",
                benefit: "Foco e energia explosiva",
                icon: "☕",
                color: "from-red-600/20 to-red-900/20",
              },
            ].map((ingredient, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="group relative bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer">
                  <div className={`absolute inset-0 bg-gradient-to-br ${ingredient.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{ingredient.icon}</div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{ingredient.name}</h3>
                    <p className="text-muted-foreground">{ingredient.benefit}</p>
                  </div>

                  <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full group-hover:animate-ping"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bloco 5 - Depoimentos Reais */}
      <section className="relative py-24 bg-gradient-to-b from-black via-muted/5 to-black">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              O que as pessoas <span className="text-primary">estão dizendo</span>
            </h2>
            <p className="text-center text-muted-foreground mb-16 text-lg">
              Depoimentos reais de quem já transformou sua vida
            </p>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-6">
            <ScrollReveal delay={100}>
              <TestimonialMessage
                avatar="👨"
                name="Carlos M."
                time="2h atrás"
                message="Cara, tô dormindo melhor e com mais vontade de treinar. Mudou muito minha rotina!"
              />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <TestimonialMessage
                avatar="👩"
                name="Juliana S."
                time="5h atrás"
                message="Voltei a ter energia no fim do dia! Antes eu só queria deitar no sofá, agora consigo aproveitar a noite."
              />
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <TestimonialMessage
                avatar="👨‍💼"
                name="Ricardo P."
                time="1 dia atrás"
                message="Minha esposa percebeu a diferença 😂🔥 Valeu cada centavo, sério!"
              />
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <TestimonialMessage
                avatar="👩‍💻"
                name="Amanda L."
                time="2 dias atrás"
                message="Trabalho o dia todo no computador e sempre ficava exausta. Com Uruboost, mantenho o foco até o final do expediente."
              />
            </ScrollReveal>

            <ScrollReveal delay={500}>
              <TestimonialMessage
                avatar="👨‍🦰"
                name="Felipe T."
                time="3 dias atrás"
                message="Achei que era só propaganda, mas funciona mesmo. Minha disposição na academia triplicou!"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Bloco 6 - Dados e Pesquisas */}
      <section className="relative py-24 bg-gradient-to-b from-black via-card/20 to-black">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
              A <span className="text-secondary">ciência</span> comprova
            </h2>
            <p className="text-center text-muted-foreground mb-16 text-lg">
              Dados e pesquisas que validam a eficácia do Uruboost
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <ScrollReveal delay={100}>
              <StatCard
                stat="+45%"
                description="dos brasileiros relatam queda de libido após os 30 anos"
                icon="📊"
              />
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <StatCard
                stat="73%"
                description="Baixa testosterona está ligada à fadiga e desmotivação crônica"
                icon="⚠️"
              />
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <StatCard
                stat="100%"
                description="Uruboost combina ativos com evidências científicas reais e comprovadas"
                icon="✅"
              />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={400}>
            <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-br from-card via-card to-card/50 border border-primary/30 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-start gap-6">
                <div className="text-6xl">🔬</div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Estudos científicos comprovam
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Pesquisas recentes demonstram que a combinação de <span className="text-primary font-semibold">Feno Grego</span>, <span className="text-secondary font-semibold">Boro</span> e <span className="text-primary font-semibold">Zinco</span> pode aumentar significativamente os níveis de testosterona livre no organismo, melhorando energia, disposição e libido.
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    Fontes: Journal of the International Society of Sports Nutrition, 2020 | Biological Trace Element Research, 2019
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bloco 7 - Qualidade de Vida */}
      <section className="relative py-32 bg-gradient-to-b from-black via-primary/5 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-primary/40 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary/30 to-primary/30 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500"></div>
                <img
                  src="/images/qualidade-vida.jpg"
                  alt="Qualidade de Vida"
                  className="relative z-10 w-full rounded-3xl shadow-2xl"
                />
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                    Não é só <span className="text-primary">energia</span>.
                  </h2>
                  <h3 className="text-4xl md:text-5xl font-bold text-secondary mb-8">
                    É confiança, presença e prazer de viver.
                  </h3>
                </div>

                <p className="text-xl text-muted-foreground leading-relaxed">
                  Uruboost vai além de um simples suplemento. É sobre recuperar a versão mais vibrante e poderosa de você mesmo. É sobre acordar com disposição, treinar com intensidade, trabalhar com foco e viver com plenitude.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "😊", text: "Bem-estar" },
                    { icon: "💼", text: "Produtividade" },
                    { icon: "❤️", text: "Relacionamentos" },
                    { icon: "🎯", text: "Objetivos" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-card/30 border border-border rounded-xl p-4 hover:border-primary/50 transition-colors"
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <span className="text-foreground font-semibold">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bloco 8 - Urgência e Oferta */}
      <section className="relative py-24 bg-gradient-to-b from-black via-primary/10 to-black overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.15),transparent_50%)]"></div>
        </div>

        <div className="container relative z-10">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block bg-primary/20 border border-primary rounded-full px-6 py-2 mb-8">
                <span className="text-primary font-bold text-sm uppercase tracking-wider">
                  ⚡ Oferta Especial
                </span>
              </div>

              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                Lote especial com <span className="text-primary">desconto</span>
                <br />
                <span className="text-secondary">válido só hoje</span>
              </h2>

              <p className="text-xl text-muted-foreground mb-12">
                Não perca essa oportunidade única de transformar sua vida com condições exclusivas
              </p>

              <div className="mb-12">
                <CountdownTimer />
              </div>

              <div className="bg-gradient-to-br from-card via-card to-primary/5 border-2 border-primary/50 rounded-3xl p-8 mb-8 shadow-2xl shadow-primary/20">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="text-left">
                    <div className="text-sm text-muted-foreground line-through mb-2">
                      De R$ 297,00
                    </div>
                    <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
                      R$ 197,00
                    </div>
                    <div className="text-lg text-secondary font-semibold">
                      Economize R$ 100,00
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <Button
                      onClick={handleCTAClick}
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground text-2xl px-12 py-8 rounded-full animate-pulse-glow shadow-2xl shadow-primary/50 transform hover:scale-110 transition-all duration-300"
                    >
                      🔥 GARANTIR MEU URUBOOST AGORA
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Entrega Rápida</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Garantia de 30 dias</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Pagamento Seguro</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Seção de Galeria de Produtos */}
      <section className="relative py-24 bg-gradient-to-b from-black via-muted/5 to-black">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Veja o <span className="text-primary">Uruboost</span> em ação
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              "/images/produto-2.jpg",
              "/images/galeria-1.jpg",
              "/images/galeria-2.jpg",
              "/images/galeria-3.jpg",
              "/images/galeria-4.jpg",
              "/images/galeria-5.jpg",
            ].map((image, index) => (
              <ScrollReveal key={index} delay={index * 50}>
                <div className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer">
                  <img
                    src={image}
                    alt={`Uruboost ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bloco 9 - Direcionamento Final */}
      <section className="relative py-32 bg-gradient-to-b from-black via-primary/10 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <ScrollReveal>
          <div className="container text-center relative z-10">
            <div className="inline-block bg-secondary/20 border border-secondary rounded-full px-8 py-3 mb-8">
              <span className="text-secondary font-bold text-lg">
                ⭐ Mais de 10.000 pessoas já escolheram o Uruboost
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Pronto para <span className="text-primary">reacender</span>
              <br />
              <span className="text-secondary">o fogo interior?</span>
            </h2>

            <p className="text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              Junte-se a milhares de pessoas que já transformaram sua energia, força e libido.
              <br />
              <span className="text-foreground font-semibold">Sua nova versão começa agora.</span>
            </p>

            <Button
              onClick={handleCTAClick}
              size="lg"
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground text-3xl px-20 py-10 rounded-full animate-pulse-glow shadow-2xl shadow-primary/50 transform hover:scale-110 transition-all duration-300 mb-8"
            >
              👉 COMPRAR AGORA — LOJA OFICIAL
            </Button>

            <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-2xl">🔒</span>
                <span>Compra 100% Segura</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-2xl">📦</span>
                <span>Envio Discreto</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-2xl">💯</span>
                <span>Satisfação Garantida</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Botão CTA Fixo Desktop */}
      <div className="fixed bottom-6 right-6 z-50 hidden md:block">
        <Button
          onClick={handleCTAClick}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-2xl shadow-primary/50 animate-pulse-glow px-8 py-6 transform hover:scale-110 transition-all duration-300"
        >
          🔥 Quero meu Uruboost agora
        </Button>
      </div>

      {/* Botão CTA Fixo Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-gradient-to-t from-black via-black to-transparent p-4">
        <Button
          onClick={handleCTAClick}
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-2xl shadow-primary/50 animate-pulse-glow py-6"
        >
          🔥 Quero meu Uruboost agora
        </Button>
      </div>
    </div>
  );
}
