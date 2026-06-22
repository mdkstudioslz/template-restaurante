import { motion } from "framer-motion";
import aboutImgSide from "../assets/imgs/rancho-unidade.png";
import ranchoImg from "../assets/imgs/rancho_3.png";

interface AboutProps {
  id: string;
}

export const About = ({ id }: AboutProps) => {
  return (
    <section
      id={id}
      className="py-24 bg-bg-dark relative overflow-hidden scroll-mt-16 border-b border-primary-gold/10"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Panel: Luxury Image Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="col-span-7"
            >
              <img
                src={aboutImgSide}
                alt="Prato premium de ostras"
                className="w-full h-[350px] sm:h-[450px] object-cover rounded-none border border-primary-gold/20 shadow-xl"
              />
            </motion.div>
            
            <div className="col-span-5 flex flex-col justify-end gap-4">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-accent-teal p-6 border border-primary-gold/20 relative"
              >
                <span className="font-serif text-3xl sm:text-5xl text-primary-gold font-bold block mb-1">8+</span>
                <span className="text-white text-[10px] sm:text-xs font-sans tracking-widest uppercase font-light leading-relaxed">
                  Anos de Tradição Litorânea
                </span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: -40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <img
                  src={ranchoImg}
                  alt="Rancho Império das Ostras"
                  className="w-full h-[200px] sm:h-[250px] object-cover rounded-none border border-primary-gold/20 shadow-xl"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Panel: Our Story Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              {/* Header */}
              <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.25em] uppercase block mb-3 font-medium">
                Nossa Casa
              </span>
              <h2 className="text-h-2 text-white mb-8">
                O Sabor Autêntico do Mar <br />
                <span className="text-primary-gold italic font-light">desde 2018</span>
              </h2>

              {/* Main text content */}
              <div className="space-y-6 text-gray-muted font-sans font-light text-sm sm:text-base leading-relaxed text-justify">
                <p>
                  No <strong className="text-white font-medium">Império das Ostras</strong>, servimos pratos deliciosos e com aquele gostinho caseiro irresistível desde 2018. Com um ambiente acolhedor e acessível, nossa maior missão é gerar sorrisos sinceros a cada refeição servida.
                </p>
                <p>
                  Mime-se com nossas delícias litorâneas e sinta o verdadeiro frescor dos ingredientes locais. Selecionamos diariamente as melhores e mais gordas ostras da região, trazendo o tesouro da Baía de São Marcos diretamente para a sua mesa, com a receita ancestral e o toque refinado que você merece.
                </p>
                <p>
                  Seja para um almoço relaxante em nossa unidade urbana no Araçagy ou para um entardecer inesquecível no nosso charmoso Rancho na Raposa, oferecemos a você uma experiência gastronômica memorável, repleta de afeto, sabor e sofisticação.
                </p>
              </div>

              {/* Highlights List */}
              <div className="grid grid-cols-2 gap-6 mt-10 border-t border-primary-gold/10 pt-8">
                <div>
                  <h4 className="font-serif text-lg text-primary-gold mb-2">Ingredientes Frescos</h4>
                  <p className="text-xs text-gray-muted font-light leading-relaxed">
                    Pesca 100% artesanal e ostras selecionadas de criatórios parceiros locais.
                  </p>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-primary-gold mb-2">Duas Experiências</h4>
                  <p className="text-xs text-gray-muted font-light leading-relaxed">
                    O dinamismo da cidade no Araçagy e a brisa marinha perfeita no nosso Rancho.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};