import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, MapPin, MessageSquare, Phone, Send, Check, Instagram } from "lucide-react";

interface ContactProps {
  id: string;
}

export const Contact = ({ id }: ContactProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "12:00",
    unit: "Araçagy",
    requests: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const formatWhatsAppMessage = () => {
    const message = `Olá! Gostaria de solicitar uma reserva:\n\n` +
      `*Nome:* ${formData.name}\n` +
      `*WhatsApp:* ${formData.phone}\n` +
      `*Pessoas:* ${formData.guests}\n` +
      `*Data:* ${formData.date.split("-").reverse().join("/")}\n` +
      `*Horário:* ${formData.time}\n` +
      `*Unidade:* ${formData.unit}\n` +
      (formData.requests ? `*Pedidos Especiais:* ${formData.requests}` : "");
    
    return encodeURIComponent(message);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Por favor, preencha os campos obrigatórios (Nome, WhatsApp e Data).");
      return;
    }
    
    // Simulate submission and trigger success
    setIsSubmitted(true);
  };

  const triggerWhatsApp = () => {
    const url = `https://wa.me/5598992329994?text=${formatWhatsAppMessage()}`;
    window.open(url, "_blank");
  };

  return (
    <section
      id={id}
      className="py-24 bg-bg-dark relative scroll-mt-16 border-b border-primary-gold/10 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-gold text-xs sm:text-sm font-sans tracking-[0.25em] uppercase block mb-3 font-medium">
            Agende Sua Experiência
          </span>
          <h2 className="text-h-2 text-white mb-4">
            Faça sua <span className="text-primary-gold italic font-light">Reserva</span>
          </h2>
          <p className="text-gray-muted font-sans font-light text-sm sm:text-base">
            Reserve sua mesa com antecedência e garanta o melhor lugar para desfrutar da culinária marinha.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-6xl mx-auto items-start">
          
          {/* Left Panel: Contact info & Policies */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="font-serif text-2xl text-white font-medium tracking-wide">
                Informações Importantes
              </h3>
              
              <div className="space-y-6 text-sm text-gray-muted font-sans font-light leading-relaxed text-justify">
                <p>
                  As reservas de mesa são mantidas por até <strong className="text-white">15 minutos</strong> de tolerância após o horário agendado.
                </p>
                <p>
                  Para eventos corporativos, aniversários ou comemorações com mais de <strong className="text-white">10 convidados</strong>, pedimos que entre em contato diretamente via telefone ou WhatsApp para receber assessoria de menu personalizada.
                </p>
              </div>

              {/* Contact numbers cards */}
              <div className="pt-6 border-t border-primary-gold/10 space-y-4">
                <a 
                  href="https://wa.me/5598992329994" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 bg-bg-card border border-primary-gold/10 hover:border-primary-gold/45 transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary-gold/10 border border-primary-gold/25 text-primary-gold shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-sans text-gray-500 uppercase tracking-widest block">Telefone & WhatsApp</span>
                    <span className="text-sm font-sans font-semibold text-white group-hover:text-primary-gold transition-colors duration-200">
                      (98) 99232-9994
                    </span>
                  </div>
                </a>

                <a 
                  href="https://www.instagram.com/imperiodasostrasoficial/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 bg-bg-card border border-primary-gold/10 hover:border-primary-gold/45 transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-primary-gold/10 border border-primary-gold/25 text-primary-gold shrink-0">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-sans text-gray-500 uppercase tracking-widest block">Siga no Instagram</span>
                    <span className="text-sm font-sans font-semibold text-white group-hover:text-primary-gold transition-colors duration-200">
                      @imperiodasostrasoficial
                    </span>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Panel: The Reservation Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-bg-card border border-primary-gold/15 p-8 sm:p-10 relative"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="booking-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Digite seu nome..."
                          className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary-gold transition-colors duration-300"
                        />
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="phone" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium">
                          WhatsApp *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(98) 99999-9999"
                          className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary-gold transition-colors duration-300"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      
                      {/* Guests count */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="guests" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" /> Pessoas
                        </label>
                        <select
                          id="guests"
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm focus:outline-none focus:border-primary-gold transition-colors duration-300"
                        >
                          <option value="1">1 Pessoa</option>
                          <option value="2">2 Pessoas</option>
                          <option value="3">3 Pessoas</option>
                          <option value="4">4 Pessoas</option>
                          <option value="5">5 Pessoas</option>
                          <option value="6">6 Pessoas</option>
                          <option value="7">7 Pessoas</option>
                          <option value="8">8 Pessoas</option>
                          <option value="9">9+ Pessoas</option>
                        </select>
                      </div>

                      {/* Date */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="date" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" /> Data *
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleChange}
                          className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm focus:outline-none focus:border-primary-gold transition-colors duration-300 color-scheme-dark"
                        />
                      </div>

                      {/* Time */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="time" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium">
                          Horário
                        </label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm focus:outline-none focus:border-primary-gold transition-colors duration-300"
                        >
                          <option value="11:30">11:30</option>
                          <option value="12:00">12:00</option>
                          <option value="12:30">12:30</option>
                          <option value="13:00">13:00</option>
                          <option value="13:30">13:30</option>
                          <option value="14:00">14:00</option>
                          <option value="17:00">17:00</option>
                          <option value="18:00">18:00</option>
                          <option value="19:00">19:00</option>
                          <option value="20:00">20:00</option>
                          <option value="21:00">21:00</option>
                          <option value="22:00">22:00</option>
                        </select>
                      </div>

                    </div>

                    {/* Unit Choice */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="unit" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" /> Escolha a Unidade
                      </label>
                      <select
                        id="unit"
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm focus:outline-none focus:border-primary-gold transition-colors duration-300"
                      >
                        <option value="Araçagy">Império das Ostras - Araçagy (Urbana)</option>
                        <option value="Rancho">Império das Ostras - Rancho (Raposa - Pé na areia)</option>
                      </select>
                    </div>

                    {/* Special Requests */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="requests" className="text-xs font-sans tracking-widest text-primary-gold uppercase font-medium flex items-center gap-1.5">
                        <MessageSquare className="h-3.5 w-3.5" /> Observações / Pedidos Especiais
                      </label>
                      <textarea
                        id="requests"
                        name="requests"
                        rows={4}
                        value={formData.requests}
                        onChange={handleChange}
                        placeholder="Ex: Aniversário, mesa perto do mar, restrições alimentares..."
                        className="px-4 py-3 bg-bg-dark border border-primary-gold/15 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary-gold transition-colors duration-300 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-primary-gold hover:bg-secondary-gold text-bg-dark font-sans text-xs font-bold tracking-widest uppercase border border-primary-gold hover:border-secondary-gold cursor-pointer transition-all duration-300 shadow-md hover:shadow-primary-gold/20 flex items-center justify-center gap-2"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Solicitar Pré-Reserva
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-10 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 flex items-center justify-center bg-primary-gold/10 border border-primary-gold rounded-full text-primary-gold mb-6">
                      <Check className="h-8 w-8" />
                    </div>

                    <h3 className="font-serif text-3xl text-white font-medium mb-3">
                      Solicitação Recebida!
                    </h3>
                    
                    <p className="text-sm text-gray-muted font-sans font-light leading-relaxed max-w-md mb-10">
                      Sua pré-reserva para o dia <strong className="text-white">{formData.date.split("-").reverse().join("/")}</strong> às <strong className="text-white">{formData.time}</strong> na unidade <strong className="text-white">{formData.unit}</strong> foi pré-registrada em nosso sistema.
                    </p>

                    <div className="space-y-4 w-full">
                      <button
                        onClick={triggerWhatsApp}
                        className="w-full py-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs font-bold tracking-widest uppercase border border-[#25D366] cursor-pointer transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                      >
                        <Phone className="h-3.5 w-3.5 fill-white" />
                        Confirmar via WhatsApp
                      </button>
                      
                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            name: "",
                            phone: "",
                            guests: "2",
                            date: "",
                            time: "12:00",
                            unit: "Araçagy",
                            requests: "",
                          });
                        }}
                        className="w-full py-3.5 bg-transparent hover:bg-white/5 text-primary-gold hover:text-white font-sans text-xs font-semibold tracking-widest uppercase border border-primary-gold/25 cursor-pointer transition-all duration-300"
                      >
                        Fazer Outra Reserva
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
