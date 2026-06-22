import { motion } from "framer-motion";
import { Clock, MapPin, Star, Utensils, ExternalLink } from "lucide-react";
import aracagyImg from "../assets/imgs/filial-aracagy.png";
import ranchoImg from "../assets/imgs/rancho-unidade-2.png";

interface UnitsProps {
  id: string;
}

export const Units = ({ id }: UnitsProps) => {
  const unitsData = [
    {
      name: "Império das Ostras - Araçagy",
      image: aracagyImg,
      rating: 4.5,
      reviewsCount: 450,
      tags: ["Climatizada", "Jantar & Drinks", "Urbana"],
      hours: "11:00 às 23:00",
      specialties: "Almoço, Jantar e Happy Hour",
      address: "Av. Conselheiro Hilton Rodrigues, São José de Ribamar - MA",
      mapUrl: "https://maps.google.com/?q=Imperio+das+Ostras+Aracagy+Hilton+Rodrigues",
    },
    {
      name: "Império das Ostras - Rancho",
      image: ranchoImg,
      rating: 4.2,
      reviewsCount: 124,
      tags: ["Pé na Areia", "Vista para o Mar", "Rústico Chique"],
      hours: "10:00 às 18:00",
      specialties: "Almoço Litorâneo e Tarde de Lazer",
      address: "Estrada da Raposa, 17, Mangue Seco - Alto do Farol, Raposa - MA",
      mapUrl: "https://maps.google.com/?q=Imperio+das+Ostras+Rancho+Raposa+MA",
    },
  ];

  return (
    <section
      id={id}
      className="py-24 bg-bg-dark relative scroll-mt-16 border-b border-primary-gold/10"
    >
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.25em] uppercase block mb-3 font-medium">
            Onde Nos Encontrar
          </span>
          <h2 className="text-h-2 text-white mb-4">
            Nossas <span className="text-primary-gold italic font-light">Unidades</span>
          </h2>
          <p className="text-gray-muted font-sans font-light text-sm sm:text-base">
            Duas atmosferas únicas criadas para proporcionar o cenário ideal para saborear o melhor da culinária litorânea.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {unitsData.map((unit, index) => (
            <motion.div
              key={unit.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-bg-card border border-primary-gold/15 overflow-hidden flex flex-col justify-between group hover:border-primary-gold/45 transition-all duration-500 shadow-xl"
            >
              {/* Image Section */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <img
                  src={unit.image}
                  alt={unit.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent" />
                
                {/* Floating Tags */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {unit.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-bg-dark/80 backdrop-blur-sm border border-primary-gold/20 text-primary-gold font-sans font-medium text-[9px] tracking-wider uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  {/* Title and Rating */}
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-6">
                    <h3 className="font-serif text-2xl text-white font-medium tracking-wide">
                      {unit.name}
                    </h3>
                    
                    {/* Google Reviews */}
                    <div className="flex items-center gap-1.5 shrink-0 bg-bg-dark/50 border border-white/5 px-2.5 py-1">
                      <Star className="h-3.5 w-3.5 fill-primary-gold text-primary-gold" />
                      <span className="text-xs font-sans font-semibold text-white">
                        {unit.rating}
                      </span>
                      <span className="text-[10px] font-sans text-gray-500">
                        ({unit.reviewsCount})
                      </span>
                    </div>
                  </div>

                  {/* Details List */}
                  <ul className="space-y-4 mb-8 text-xs sm:text-sm font-sans font-light text-gray-muted">
                    <li className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-primary-gold shrink-0" />
                      <span>
                        Funcionamento: <strong className="text-white font-normal">{unit.hours}</strong>
                      </span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Utensils className="h-4 w-4 text-primary-gold shrink-0" />
                      <span>{unit.specialties}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-primary-gold shrink-0 mt-0.5" />
                      <span>{unit.address}</span>
                    </li>
                  </ul>
                </div>

                {/* Map Action Button */}
                <button
                  onClick={() => window.open(unit.mapUrl, "_blank")}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-transparent hover:bg-primary-gold/10 border border-primary-gold/30 hover:border-primary-gold text-primary-gold hover:text-white font-sans text-xs font-semibold tracking-widest uppercase cursor-pointer transition-all duration-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Ver no Google Maps
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
