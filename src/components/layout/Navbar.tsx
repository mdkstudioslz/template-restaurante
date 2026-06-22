import { useState, useEffect, useRef } from "react";
import { Container } from "../shared/Container";
import logo from "../../assets/imgs/logo.png";
import instagramIcon from "../../assets/icons/instagram_icon.svg";
import whatsappIcon from "../../assets/icons/whatsapp_icon.svg";
import { NavItem } from "../shared/NavItem";
import { Sidebar } from "./Sidebar";
import { BtnLink } from "../shared/BtnLink";
import { Menu } from "lucide-react";

const navItems = [
  { href: "#home", text: "Início" },
  { href: "#sobre-nos", text: "Nossa Casa" },
  { href: "#cardapio", text: "Cardápio" },
  { href: "#promocoes", text: "Promoções" },
  { href: "#unidades", text: "Unidades" },
  { href: "#reservar", text: "Reservar" },
];

export const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleScrollToSection = (id: string) => {
    const section = document.querySelector(id);
    if (!section) return;

    const navbarHeight = document.querySelector("header")?.offsetHeight || 0;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: sectionTop - navbarHeight + 2,
      behavior: "smooth",
    });

    setActiveSection(id);
    setIsSidebarOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: "-120px 0px -40% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      }
    }, observerOptions);

    observerRef.current = observer;

    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      navItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section) observer.unobserve(section);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header 
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 border-b bg-[#06090e]/90 backdrop-blur-md border-primary-gold/15 py-3 shadow-lg ${
          isScrolled 
            ? "lg:bg-[#06090e]/90 lg:backdrop-blur-md lg:border-primary-gold/15 lg:py-3 lg:shadow-lg" 
            : "lg:bg-transparent lg:backdrop-blur-none lg:border-transparent lg:py-5 lg:shadow-none"
        }`}
      >
        <Container>
          <nav className="w-full flex justify-between items-center relative">
            {/* Logo */}
            <a href="/" className="relative z-20 flex items-center transition-transform duration-300 hover:scale-105">
              <img
                src={logo}
                alt="Logo Império das Ostras"
                className="h-16 w-auto object-contain brightness-110"
              />
              <span className="sr-only">Império das Ostras - Página inicial</span>
            </a>

            {/* Botão mobile */}
            <button
              onClick={toggleSidebar}
              aria-label="Abrir menu de navegação"
              className="lg:hidden z-20 p-2 text-primary-gold hover:text-secondary-gold transition-colors duration-200"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Menu Desktop */}
            <div
              className="hidden lg:flex flex-row w-full lg:justify-between lg:items-center 
              lg:static lg:top-0 lg:h-auto lg:overflow-visible lg:py-0"
            >
              {/* Navigation Links */}
              <ul className="flex flex-col lg:flex-row gap-y-4 gap-x-8 w-full lg:justify-end lg:mr-10 lg:items-center">
                {navItems.map((item) => (
                  <NavItem
                    href={item.href}
                    text={item.text}
                    key={item.href}
                    onClick={() => handleScrollToSection(item.href)}
                    className={`font-sans tracking-widest text-xs uppercase cursor-pointer hover:text-primary-gold transition-colors duration-300 nav-link-underline ${
                      activeSection === item.href ? "text-primary-gold active font-medium" : "text-gray-muted"
                    }`}
                  />
                ))}
              </ul>

              {/* Botão de Reserva */}
              <div className="lg:min-w-max flex items-center gap-4">
                <BtnLink
                  text="Reservar Mesa"
                  href="#reservar"
                  onClick={() => handleScrollToSection("#reservar")}
                  className="text-bg-dark font-sans text-xs font-semibold tracking-widest uppercase bg-primary-gold hover:bg-secondary-gold px-6 py-2.5 rounded-none border border-primary-gold hover:border-secondary-gold transition-all duration-300 shadow-md hover:shadow-primary-gold/20"
                />
              </div>
            </div>
          </nav>
        </Container>
      </header>

      {/* Sidebar Mobile */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={toggleSidebar}
        navItems={navItems}
        instagramIconSrc={instagramIcon}
        whatsappIconSrc={whatsappIcon}
        onNavigate={handleScrollToSection}
        activeSection={activeSection}
      />
    </>
  );
};
