import { CanvasParticles } from "../components/shared/CanvasParticles";
import heroBg from "../assets/imgs/chatgpt_image_15_de_jun._de_2026_18_00_20.png";
import { motion } from "framer-motion";

interface HeroProps {
  id: string;
}

export const Hero = ({ id }: HeroProps) => {
  const handleScrollTo = (selector: string) => {
    const target = document.querySelector(selector);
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
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-bg-dark"
    >
      {/* Background Image with elegant zoom-out and dark gradients */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.35 }}
        transition={{ duration: 2.0, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src={heroBg}
          alt="Império das Ostras Seafood"
          className="w-full h-full object-cover object-center"
        />
        {/* Deep luxury vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-transparent to-bg-dark" />
      </motion.div>

      {/* Floating Canvas Particles */}
      <CanvasParticles color="rgba(212, 175, 55, 0.2)" density={60} />

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 text-center py-20 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2 }}
          className="flex flex-col items-center max-w-4xl"
        >
          {/* Subtle gold line & tagline */}
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-8 bg-primary-gold"></span>
            <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.3em] uppercase font-medium">
              Desde 2018 | Alta Gastronomia do Mar
            </span>
            <span className="h-[1px] w-8 bg-primary-gold"></span>
          </div>

          {/* Main Title */}
          <h1 className="text-h-1 mb-8 tracking-wide glow-gold font-serif">
            <span className="text-white block font-light">Império das</span>
            <span className="text-primary-gold font-bold italic">Ostras</span>
          </h1>

          {/* Description */}
          <p className="text-gray-muted text-sm sm:text-lg md:text-xl font-sans font-light tracking-wide max-w-2xl leading-relaxed mb-12">
            Desfrute do mais fresco e sofisticado sabor das marés em São Luís. 
            Uma verdadeira celebração das ostras e dos frutos do mar preparados com maestria.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => handleScrollTo("#reservar")}
              className="px-8 py-3.5 bg-primary-gold hover:bg-secondary-gold text-bg-dark font-sans text-xs font-semibold tracking-widest uppercase border border-primary-gold hover:border-secondary-gold cursor-pointer transition-all duration-300 shadow-lg hover:shadow-primary-gold/25"
            >
              Reservar Mesa
            </button>
            <button
              onClick={() => handleScrollTo("#cardapio")}
              className="px-8 py-3.5 bg-transparent hover:bg-white/5 text-primary-gold hover:text-white font-sans text-xs font-semibold tracking-widest uppercase border border-primary-gold/40 hover:border-white cursor-pointer transition-all duration-300"
            >
              Explorar Cardápio
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.5, duration: 1.0 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
        onClick={() => handleScrollTo("#sobre-nos")}
      >
        <span className="text-[10px] text-gray-muted tracking-[0.4em] uppercase font-light mb-2 group-hover:text-primary-gold transition-colors duration-300">
          Descubra
        </span>
        <div className="w-[1px] h-10 bg-primary-gold/40 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
            className="absolute left-0 top-0 w-full h-1/2 bg-primary-gold"
          />
        </div>
      </motion.div>
    </section>
  );
};