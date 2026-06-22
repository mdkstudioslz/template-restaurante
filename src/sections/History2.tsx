import { motion } from "framer-motion";
import rancho1 from "../assets/imgs/ChatGPT Image 22 de jun. de 2026, 11_55_54.png";
import rancho2 from "../assets/imgs/rancho_2.png";
import rancho3 from "../assets/imgs/rancho_5.png";
import rancho4 from "../assets/imgs/ChatGPT Image 22 de jun. de 2026, 11_38_21.png";
import dishBg1 from "../assets/imgs/captura_de_tela_2026_06_15_182544.png";
import dishBg2 from "../assets/imgs/rancho_7.png";

interface HistoryProps {
  id: string;
}

export const History2 = ({ id }: HistoryProps) => {
  const galleryItems = [
    {
      src: rancho1,
      title: "Rancho Beira-Mar",
      category: "Nossa Unidade Raposa",
      sizeClass: "md:col-span-8 h-80",
    },
    {
      src: dishBg1,
      title: "Marisco Fresco",
      category: "Gastronomia",
      sizeClass: "md:col-span-4 h-80",
    },
    {
      src: rancho2,
      title: "Deck Sunset",
      category: "Vista Privilegiada",
      sizeClass: "md:col-span-4 h-80",
    },
    {
      src: rancho3,
      title: "Ambiente Rústico",
      category: "Pé na Areia",
      sizeClass: "md:col-span-4 h-80",
    },
    {
      src: dishBg2,
      title: "Ostras Imperial",
      category: "Especialidade",
      sizeClass: "md:col-span-4 h-80",
    },
    {
      src: rancho4,
      title: "Brisa do Rancho",
      category: "Raposa - MA",
      sizeClass: "md:col-span-12 h-[350px]",
    },
  ];

  return (
    <section
      id={id}
      className="py-24 bg-[#0a0e17] relative scroll-mt-16 border-b border-primary-gold/10 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.25em] uppercase block mb-3 font-medium">
            Experiência Visual
          </span>
          <h2 className="text-h-2 text-white mb-4">
            Nosso <span className="text-primary-gold italic font-light">Rancho e Pratos</span>
          </h2>
          <p className="text-gray-muted font-sans font-light text-sm sm:text-base">
            Um vislumbre da atmosfera mágica do Rancho na Raposa e do cuidado na preparação dos nossos pratos.
          </p>
        </div>

        {/* Masonry Tiled Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group border border-primary-gold/10 ${item.sizeClass}`}
            >
              {/* Photo */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gold gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/40 to-transparent opacity-60 group-hover:opacity-90 group-hover:bg-[#06090e]/80 transition-all duration-300 flex flex-col justify-end p-6" />

              {/* Title & Category appearing on hover */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[10px] font-sans tracking-widest text-primary-gold uppercase block mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
