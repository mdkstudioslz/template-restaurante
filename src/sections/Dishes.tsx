import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Flame, GlassWater, Award } from "lucide-react";

interface MenuItem {
  name: string;
  description: string;
  price: number;
  halfPrice?: number;
  signature?: boolean;
  tag?: string;
}

interface MenuData {
  [key: string]: MenuItem[];
}

const menuData: MenuData = {
  ostras: [
    { name: "Ostra Pequena", description: "Dúzia de ostras frescas pequenas de cultivo local.", price: 20 },
    { name: "Ostra Média", description: "Dúzia de ostras frescas médias, carnosas e limpas.", price: 30 },
    { name: "Ostra Grande", description: "Dúzia de ostras frescas selecionadas de tamanho grande.", price: 50 },
    { name: "Explosão Imperial", description: "Combo especial com 3 dúzias de ostras médias frescas servidas no gelo e 5 long necks Heineken.", price: 100, signature: true, tag: "Mais Vendido" },
    { name: "Combo de Ostras (5dz.)", description: "Super combo com 5 dúzias de ostras médias selecionadas, ideal para compartilhar.", price: 40 },
  ],
  entradas: [
    { name: "Explosão do Mar", description: "Um banquete litorâneo: Ostras frescas, camarão alho e óleo, camarão à milanesa, caranguejo, patinha de caranguejo, ovos de codorna e batata frita.", price: 180, signature: true, tag: "Assinatura Chef" },
    { name: "Ova de Pescada", description: "Ovas de pescada fritas na chapa acompanhadas de farofa dourada e vinagrete da casa.", price: 120 },
    { name: "Carne de Sol (Picanha)", description: "Tiras suculentas de picanha de sol na chapa, acompanhadas de batatas fritas crocantes, farofa e vinagrete.", price: 95 },
    { name: "Camarão à Milanesa", description: "Camarões graúdos empanados e fritos, servidos com farofa e sua escolha de vinagrete ou molho rosê especial.", price: 95 },
    { name: "Camarão Alho e Óleo", description: "Camarões refogados no azeite, alho laminado e ervas, servidos com farofa e vinagrete.", price: 90 },
    { name: "Isca de Peixe", description: "Iscas crocantes de filé de peixe frito, servidas com farofa e vinagrete da casa.", price: 90 },
    { name: "Pescada Frita", description: "Pescada inteira frita na hora com casca crocante, servida com farofa e vinagrete.", price: 90 },
    { name: "Caranguejo Toc Toc (6 un.)", description: "Seis unidades de caranguejo cozidos no tempero tradicional de ervas e leite de coco, acompanhados de farofa e vinagrete.", price: 70 },
    { name: "Sururu ao Leite de Coco", description: "Molusco sururu cozido no leite de coco fresco com cheiro verde. Acompanha arroz branco, farofa e ovo cozido.", price: 65 },
    { name: "Patinha de Caranguejo", description: "Patinhas de caranguejo empanadas e fritas, acompanhadas de farofa e vinagrete.", price: 65 },
    { name: "Pastel Especial (10 un.)", description: "Dez unidades de pastéis crocantes fritos na hora nos sabores caranguejo ou camarão.", price: 40 },
    { name: "Casquinha de Caranguejo", description: "Carne de caranguejo refogada e gratinada na própria casca, acompanhada de farofa e vinagrete.", price: 35 },
    { name: "Tarioba (Dúzia)", description: "Moluscos tarioba cozidos em caldo temperado de pirão e ovos cozidos.", price: 35 },
    { name: "Calabresa Acebolada", description: "Calabresa fatiada na chapa com cebolas douradas, servida com farofa e vinagrete.", price: 35 },
    { name: "Caldo de Ostras", description: "Caldo concentrado e encorpado de ostras com leite de coco e cheiro-verde.", price: 30 },
    { name: "Macaxeira Frita", description: "Porção generosa de macaxeira cozida e frita até ficar crocante, servida com molho rosê.", price: 30 },
    { name: "Prato Kids", description: "Escolha de filé de frango ou carne bovina grelhada, acompanhada de arroz branco, batata frita e farofa.", price: 30 },
    { name: "Batata Frita", description: "Porção de batatas fritas crocantes com molho rosê especial da casa.", price: 25 },
  ],
  grelhados: [
    { name: "Picanha Grelhada", description: "Corte nobre de picanha grelhada na brasa. Acompanha arroz branco ou baião de dois, feijão tropeiro, farofa e vinagrete.", price: 210 },
    { name: "Carne de Sol Picanha Grelhada", description: "Nossa famosa picanha de sol grelhada na chapa. Acompanha arroz branco ou baião de dois, feijão tropeiro, farofa e vinagrete.", price: 195, signature: true },
    { name: "Camarão Grelhado sem Casca", description: "Camarões limpos grelhados com ervas finas. Acompanha arroz ou baião, pirão da casa, farofa e vinagrete.", price: 185 },
    { name: "Camarão Grelhado com Casca", description: "Camarões inteiros grelhados na chapa. Acompanha arroz branco ou baião, pirão, farofa e vinagrete.", price: 175 },
    { name: "Filé de Cavala Grelhado", description: "Filé de cavala fresca selada na chapa com ervas. Acompanha arroz branco ou baião, pirão, farofa e vinagrete.", price: 160 },
    { name: "Anchova Grelhada GG", description: "Anchova inteira tamanho gigante grelhada na brasa. Acompanha arroz ou baião, pirão encorpado, farofa e vinagrete.", price: 220, tag: "Serve 3 pessoas" },
    { name: "Anchova Grelhada Grande", description: "Anchova grande inteira grelhada na brasa. Acompanha arroz ou baião, pirão, farofa e vinagrete.", price: 185 },
    { name: "Anchova Grelhada Média", description: "Anchova média inteira grelhada na brasa. Acompanha arroz ou baião, pirão, farofa e vinagrete.", price: 165 },
    { name: "Anchova Grelhada Pequena", description: "Anchova pequena inteira grelhada na brasa. Acompanha arroz ou baião, pirão, farofa e vinagrete.", price: 140 },
  ],
  refeicoes: [
    { name: "Cavala Suprema", description: "Lombo nobre de cavala grelhado servido com molho especial de frutos do mar. Acompanha arroz de mariscos e pirão.", price: 400, signature: true, tag: "Especialidade" },
    { name: "Arroz de Mariscos", description: "Arroz cozido no caldo de mariscos com camarão, polvo, lula, sururu e tempero litorâneo.", price: 170, halfPrice: 85 },
    { name: "Peixada Mista", description: "Cozido tradicional de pescada e cavala com legumes, leite de coco e ovos. Acompanha arroz e pirão.", price: 170, halfPrice: 95 },
    { name: "Torta de Camarão", description: "Torta tradicional maranhense de camarão gratinada, farta em tempero caseiro. Acompanha arroz de cuxá e farofa.", price: 165, halfPrice: 90 },
    { name: "Camaroada sem Casca", description: "Camarões descascados cozidos em caldo aromático de leite de coco e coentro. Acompanha arroz e pirão.", price: 175, halfPrice: 100 },
    { name: "Camaroada com Casca", description: "Camarões inteiros com casca cozidos em caldo aromático litorâneo. Acompanha arroz e pirão.", price: 165, halfPrice: 95 },
    { name: "Capão", description: "Cozido tradicional de capão caipira com legumes e ovos. Acompanha arroz branco e pirão concentrado.", price: 210 },
    { name: "Filé ao Molho Madeira", description: "Medalhões de filé mignon grelhados com clássico molho madeira e cogumelos. Acompanha arroz branco e purê.", price: 195 },
    { name: "Galinha Caipira", description: "Galinha caipira ensopada no molho pardo tradicional. Acompanha arroz branco, feijão de corda e farofa.", price: 190 },
    { name: "Carne de Sol Picanha (600g)", description: "Corte especial de picanha de sol grelhada na chapa com manteiga da terra, cebola roxa e macaxeira.", price: 190 },
    { name: "Mariscada", description: "Mix de mariscos locais (camarão, sururu, tarioba) cozidos no leite de coco e azeite de dendê. Acompanha arroz e pirão.", price: 175 },
    { name: "Peixada Simples", description: "Pescada fresca cozida com legumes selecionados, leite de coco e ovos. Acompanha arroz e pirão.", price: 160, halfPrice: 90 },
    { name: "Peixe ao Escabeche", description: "Postas de pescada frita finalizadas com molho cremoso de vegetais e leite de coco. Acompanha arroz e pirão.", price: 160, halfPrice: 90 },
    { name: "Torta de Caranguejo", description: "Torta tradicional de caranguejo gratinada no forno com temperos locais. Acompanha arroz de cuxá e farofa.", price: 140, halfPrice: 90 },
    { name: "Caranguejada (10 un.)", description: "Dez caranguejos cozidos no caldo de leite de coco e ervas. Acompanha arroz de toucinho, vinagrete e farofa.", price: 140, halfPrice: 80, tag: "MP = 5 un." },
    { name: "Torta de Ostras", description: "Torta artesanal de ostras selecionadas, gratinada no forno. Acompanha arroz de cuxá e farofa.", price: 130, halfPrice: 80 },
    { name: "Arroz de Ostras", description: "Arroz cremoso cozido no caldo de ostras com tempero especial da casa.", price: 130 },
    { name: "Pescadinha Cozida", description: "Pescadinha fresca cozida no caldo de leite de coco. Acompanha arroz branco, pirão e vinagrete.", price: 110 },
    { name: "Peixe Pedra Frito", description: "Peixe-pedra local frito na hora com pele super crocante. Acompanha arroz, pirão e vinagrete.", price: 110, halfPrice: 80 },
  ],
  bebidas: [
    { name: "Ostra Beach", description: "Drink autoral refrescante com Pitaya, rum, Malibu, suco de limão, açúcar, energético de coco, acompanhado por 3un de ostras médias.", price: 30, signature: true, tag: "Autoral" },
    { name: "Geleira Tropical", description: "Drink exclusivo com Aperol, licor de laranja, vodka Absolut, xarope de maçã verde e gelo Frozen batido.", price: 35, signature: true, tag: "Autoral" },
    { name: "Baden Baden 600ml", description: "Cerveja artesanal Baden Baden, consulte estilos disponíveis.", price: 19 },
    { name: "Heineken 600ml", description: "Cerveja Heineken garrafa 600ml servida estupidamente gelada.", price: 18 },
    { name: "Eisenbahn 600ml", description: "Cerveja Eisenbahn Pilsen garrafa 600ml.", price: 14.99 },
    { name: "Amstel 600ml", description: "Cerveja Amstel garrafa 600ml.", price: 12 },
    { name: "Devassa 600ml", description: "Cerveja Devassa garrafa 600ml.", price: 9 },
    { name: "Long Neck Premium", description: "Heineken, Sol Premium ou Amstel Ultra garrafa long neck.", price: 12 },
    { name: "Gin Tônica Especial", description: "Gin, tônica, fatias de limão siciliano e especiarias (Nacional/Importado).", price: 30, halfPrice: 35, tag: "Nac / Imp" },
    { name: "Gin Tropical / Melancita", description: "Gin com energético tropical ou melancia, rodelas de laranja e morango frescos.", price: 30, halfPrice: 35, tag: "Nac / Imp" },
    { name: "Negroni clássico", description: "Gin, Vermute tinto e Campari clássicos (Nacional/Importado).", price: 35, halfPrice: 39, tag: "Nac / Imp" },
    { name: "Moscow Mule", description: "Vodka, suco de limão, xarope de gengibre e espuma de gengibre cremosa.", price: 30 },
    { name: "Aperol Spritz", description: "Aperol, espumante Prosecco, água gaseificada e fatia de laranja.", price: 30 },
    { name: "Caipifruta de Estação", description: "Vodka ou cachaça nacional batida com frutas frescas da estação (Nacional/Importada).", price: 25, halfPrice: 30, tag: "Nac / Imp" },
    { name: "Caipiveja Refrescante", description: "Cerveja long neck batida com limão, gelo e borda de sal na taça.", price: 28 },
    { name: "Mojito Tradicional", description: "Rum, folhas de hortelã fresca, suco de limão, açúcar e água com gás.", price: 28 },
    { name: "Piña Colada", description: "Rum, suco de abacaxi, leite de coco e leite condensado.", price: 28 },
    { name: "Cozumel Especial", description: "Cerveja long neck servida em taça crustrada com sal e muito limão.", price: 26 },
    { name: "Jarra de Suco Natural", description: "Jarra de suco natural da fruta com leite (R$ 25) ou puro sem leite (R$ 20).", price: 20, halfPrice: 25, tag: "Sem / Com Leite" },
    { name: "Água de Coco Jarra", description: "Jarra de 1L de água de coco fresca e natural da Raposa.", price: 25 },
  ],
};

const categoryTabs = [
  { id: "ostras", label: "Ostras", icon: Award },
  { id: "entradas", label: "Tira-Gostos", icon: Flame },
  { id: "grelhados", label: "Grelhados", icon: Flame },
  { id: "refeicoes", label: "Refeições", icon: Award },
  { id: "bebidas", label: "Drinks & Cervejas", icon: GlassWater },
];

interface DishesProps {
  id: string;
}

export const Dishes = ({ id }: DishesProps) => {
  const [activeTab, setActiveTab] = useState("ostras");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuData[activeTab].filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section
      id={id}
      className="py-24 bg-[#0a0e17] relative scroll-mt-16 border-b border-primary-gold/10"
    >
      {/* Background radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,47,53,0.15),transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.25em] uppercase block mb-3 font-medium">
            Menu Exclusivo
          </span>
          <h2 className="text-h-2 text-white mb-4">
            Nosso <span className="text-primary-gold italic font-light">Cardápio</span>
          </h2>
          <p className="text-gray-muted font-sans font-light text-sm sm:text-base">
            Uma seleção refinada de iguarias litorâneas maranhenses cozidas com afeto e frescor incomparável.
          </p>
        </div>

        {/* Search & Tabs Controls */}
        <div className="flex flex-col gap-8 items-center max-w-5xl mx-auto mb-16">
          
          {/* Search bar */}
          <div className="relative w-full max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-primary-gold/70" />
            </span>
            <input
              type="text"
              placeholder="Pesquisar prato no menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-bg-dark border border-primary-gold/20 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-primary-gold transition-colors duration-300"
            />
          </div>

          {/* Categories Horizontal Tabs */}
          <div className="flex flex-wrap justify-center gap-3 w-full border-b border-primary-gold/10 pb-6">
            {categoryTabs.map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchQuery("");
                  }}
                  className={`flex items-center gap-2 px-5 py-2.5 text-xs font-sans font-semibold tracking-wider uppercase border cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "bg-primary-gold text-bg-dark border-primary-gold shadow-md shadow-primary-gold/10"
                      : "bg-transparent text-gray-muted border-primary-gold/20 hover:border-primary-gold/60 hover:text-white"
                  }`}
                >
                  <IconComp className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

        </div>

        {/* Menu Items Grid */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          >
            <AnimatePresence mode="wait">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex flex-col pb-6 border-b border-primary-gold/10 last:border-b-0 hover:bg-white/[0.01] px-4 py-3 transition-colors duration-300 group"
                  >
                    
                    {/* Item Title and Price */}
                    <div className="flex justify-between items-baseline gap-4 mb-2">
                      <h3 className="font-serif text-lg sm:text-xl text-white font-medium tracking-wide flex items-center gap-2 group-hover:text-primary-gold transition-colors duration-300">
                        {item.name}
                        {item.signature && (
                          <span className="inline-flex items-center justify-center p-1 rounded-full bg-primary-gold/10 text-primary-gold">
                            <Flame className="h-3 w-3 fill-primary-gold" />
                          </span>
                        )}
                        {item.tag && (
                          <span className="text-[9px] font-sans font-semibold uppercase tracking-widest px-2 py-0.5 bg-primary-gold/15 text-primary-gold">
                            {item.tag}
                          </span>
                        )}
                      </h3>
                      
                      {/* Price Display */}
                      <div className="text-right shrink-0">
                        <span className="font-sans text-sm sm:text-base font-semibold text-primary-gold">
                          R$ {item.price.toFixed(2).replace(".", ",")}
                        </span>
                        {item.halfPrice && (
                          <span className="block text-[10px] text-gray-muted mt-0.5">
                            {item.tag === "MP = 5 un." || item.tag === "Nac / Imp" || item.tag === "Sem / Com Leite" 
                              ? ` / R$ ${item.halfPrice.toFixed(2).replace(".", ",")}`
                              : ` (Meia: R$ ${item.halfPrice.toFixed(2).replace(".", ",")})`}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-muted font-sans font-light leading-relaxed">
                      {item.description}
                    </p>

                  </motion.div>
                ))
              ) : (
                <div className="col-span-1 md:col-span-2 text-center py-12 text-gray-500 font-sans font-light text-sm">
                  Nenhum prato encontrado com o termo digitado.
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Small Notice */}
        <div className="text-center max-w-xl mx-auto mt-16 text-[10px] sm:text-xs text-gray-500 font-sans font-light">
          * As meias porções (MP) têm um valor proporcional ajustado para a preparação individualizada e estão sujeitas à disponibilidade. Imagens meramente ilustrativas para fins de divulgação.
        </div>

      </div>
    </section>
  );
};
