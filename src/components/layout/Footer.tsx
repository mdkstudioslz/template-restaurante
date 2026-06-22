import { Container } from "../shared/Container";
import mdkLogo from "/logo-mdk.webp";
import logo from "../../assets/imgs/logo.png";
import instagramIcon from "../../assets/icons/white-icon-instagram.svg";
import whatsappIcon from "../../assets/icons/white-icon-whatsapp.svg";
import { NavItem } from "../shared/NavItem";

const navItems = [
  { href: "#home", text: "Início" },
  { href: "#sobre-nos", text: "Nossa Casa" },
  { href: "#cardapio", text: "Cardápio" },
  { href: "#promocoes", text: "Promoções" },
  { href: "#unidades", text: "Unidades" },
  { href: "#reservar", text: "Reservar" },
];

export const Footer = () => {
  return (
    <footer className="bg-bg-dark text-white text-xs py-16 px-6 relative w-full overflow-hidden border-t border-primary-gold/15">
      <Container>
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12 text-center lg:text-left">

          {/* Column 1: Logo & Socials */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <a href="/" className="transition-transform duration-300 hover:scale-105">
              <img src={logo} alt="Logo Império das Ostras" className="h-20 w-auto object-contain brightness-110" />
            </a>

            <div className="flex flex-col gap-3 mt-4 text-sm font-sans font-light text-gray-muted">
              <a className="flex items-center gap-3 justify-center lg:justify-start hover:text-primary-gold transition-colors duration-200" href="https://www.instagram.com/imperiodasostrasslz/" target="_blank" rel="noreferrer">
                <img src={instagramIcon} className="w-5" alt="Instagram" />
                @imperiodasostrasslz
              </a>
              <a className="flex items-center gap-3 justify-center lg:justify-start hover:text-primary-gold transition-colors duration-200" href="https://wa.me/5598991965948" target="_blank" rel="noreferrer">
                <img src={whatsappIcon} className="w-5" alt="WhatsApp" />
                (98) 99196-5948
              </a>
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="font-serif text-primary-gold text-lg font-medium mb-6 tracking-wider">LINKS ÚTEIS</h3>
            <ul className="flex flex-col gap-3 text-gray-muted items-center lg:items-start font-sans text-xs">
              {navItems.map((item, key) => (
                <NavItem
                  href={item.href}
                  text={item.text}
                  key={key}
                  className="hover:text-primary-gold tracking-wider uppercase transition-colors duration-200"
                />
              ))}
            </ul>
          </div>

          {/* Column 3: Where We Are */}
          <div className="flex flex-col items-center lg:items-start font-sans text-xs text-gray-muted space-y-4">
            <h3 className="font-serif text-primary-gold text-lg font-medium tracking-wider mb-2">ONDE ESTAMOS</h3>
            <div>
              <p className="font-bold text-white mb-1 uppercase tracking-wider">UNIDADE ARAÇAGY</p>
              <p className="font-light leading-relaxed">Av. Conselheiro Hilton Rodrigues, São José de Ribamar - MA</p>
            </div>
            <div>
              <p className="font-bold text-white mb-1 uppercase tracking-wider">UNIDADE RANCHO</p>
              <p className="font-light leading-relaxed">Estrada da Raposa, 17, Mangue Seco - Alto do Farol, Raposa - MA</p>
            </div>
          </div>

          {/* Column 4: Opening Hours */}
          <div className="flex flex-col items-center lg:items-start font-sans text-xs text-gray-muted space-y-4">
            <h3 className="font-serif text-primary-gold text-lg font-medium tracking-wider mb-2">HORÁRIOS</h3>
            <div>
              <p className="font-bold text-white mb-1 uppercase tracking-wider">UNIDADE ARAÇAGY</p>
              <p className="font-light leading-relaxed">Aberto diariamente das 11:00 às 23:00</p>
            </div>
            <div>
              <p className="font-bold text-white mb-1 uppercase tracking-wider">UNIDADE RANCHO</p>
              <p className="font-light leading-relaxed">Aberto diariamente das 10:00 às 18:00</p>
            </div>
          </div>
          
        </div>

        {/* Separator line */}
        <hr className="border-primary-gold/15 mb-8" />

        {/* Copyright & Creator */}
        <div className="flex flex-col items-center gap-4 text-xs font-sans font-light text-gray-500">
          <span>© {new Date().getFullYear()} Império das Ostras. Todos os direitos reservados.</span>
          <a href="https://mdkstudio.com.br" target="_blank" rel="noreferrer" className="w-24 opacity-80 hover:opacity-100 transition-opacity duration-300">
            <img src={mdkLogo} alt="Logo StarBlink" className="brightness-90" />
          </a>
        </div>
      </Container>
    </footer>
  );
};