import { motion } from "framer-motion";
import { Sparkles, Clock, Flame, ArrowRight } from "lucide-react";

interface HistoryProps {
  id: string;
}

export const History1 = ({ id }: HistoryProps) => {
  const promotions = [
    {
      title: "Explosão Imperial",
      subtitle: "O Combo Mais Desejado",
      description: "Desfrute de 3 dúzias de ostras médias frescas abertas na hora, servidas no gelo com limão, acompanhadas de 5 cervejas long neck Heineken estupidamente geladas.",
      price: "R$ 100",
      originalPrice: "R$ 150",
      badge: "Mais Vendido",
      icon: Flame,
      highlight: true,
    },
    {
      title: "Happy Hour Araçagy",
      subtitle: "De Segunda a Quinta",
      description: "Das 17h às 20h na unidade Araçagy. Chopp Devassa em dobro e 20% de desconto em toda a nossa carta de drinks autorais. A maré perfeita para o seu pós-expediente.",
      price: "Chopp Dobrado",
      originalPrice: null,
      badge: "Happy Hour",
      icon: Clock,
      highlight: false,
    },
    {
      title: "Quinta do Caranguejo",
      subtitle: "Tradição Semanal",
      description: "Toda quinta-feira, venha saborear o autêntico Caranguejo Toc Toc cozido no leite de coco fresco e temperos regionais. O combo com 6 unidades por um preço especial.",
      price: "R$ 59,90",
      originalPrice: "R$ 70,00",
      badge: "Toda Quinta",
      icon: Sparkles,
      highlight: false,
    },
  ];

  const handleScrollToBooking = () => {
    const target = document.querySelector("#reservar");
    if (!target) return;
    const offset = document.querySelector("header")?.offsetHeight || 0;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  };

  return (
    <section
      id={id}
      className="py-24 bg-[#0a0e17] relative scroll-mt-16 border-b border-primary-gold/10 overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-gold/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.25em] uppercase block mb-3 font-medium">
            Ofertas Especiais
          </span>
          <h2 className="text-h-2 text-white mb-4">
            Nossas <span className="text-primary-gold italic font-light">Promoções</span>
          </h2>
          <p className="text-gray-muted font-sans font-light text-sm sm:text-base">
            Preparamos combos e experiências únicas para que você aproveite o melhor do mar com condições excepcionais.
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {promotions.map((promo, index) => {
            const IconComponent = promo.icon;
            return (
              <motion.div
                key={promo.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`bg-bg-card flex flex-col justify-between p-8 border relative group transition-all duration-300 ${
                  promo.highlight
                    ? "border-primary-gold shadow-lg shadow-primary-gold/5"
                    : "border-primary-gold/15 hover:border-primary-gold/40"
                }`}
              >
                {/* Floating Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2.5 py-1 text-[9px] font-sans font-semibold tracking-wider uppercase ${
                    promo.highlight 
                      ? "bg-primary-gold text-bg-dark" 
                      : "bg-primary-gold/15 text-primary-gold"
                  }`}>
                    {promo.badge}
                  </span>
                </div>

                {/* Card Header & Content */}
                <div>
                  <div className={`w-12 h-12 flex items-center justify-center border border-primary-gold/30 rounded-none mb-6 text-primary-gold group-hover:scale-110 transition-transform duration-300 ${
                    promo.highlight ? "bg-primary-gold/15" : "bg-bg-dark"
                  }`}>
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <span className="text-gray-500 text-[10px] font-sans tracking-widest uppercase block mb-1">
                    {promo.subtitle}
                  </span>
                  
                  <h3 className="font-serif text-2xl text-white mb-4 font-medium">
                    {promo.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-muted font-sans font-light leading-relaxed mb-8">
                    {promo.description}
                  </p>
                </div>

                {/* Price and CTA */}
                <div className="border-t border-primary-gold/10 pt-6 mt-auto">
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-sans font-bold text-primary-gold">
                      {promo.price}
                    </span>
                    {promo.originalPrice && (
                      <span className="text-xs text-gray-500 line-through">
                        {promo.originalPrice}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={handleScrollToBooking}
                    className="flex items-center gap-2 text-[11px] font-sans font-semibold tracking-widest uppercase text-white hover:text-primary-gold transition-colors duration-200 cursor-pointer"
                  >
                    Aproveitar Oferta
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1.5 transition-transform duration-200" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
