import { useEffect } from "react";
import { BtnLink } from "../shared/BtnLink";
import { BtnIcon } from "../shared/BtnIcon";
import { X } from "lucide-react";
import logo from "../../assets/imgs/logo.png";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { href: string; text: string }[];
  instagramIconSrc: string;
  whatsappIconSrc: string;
  onNavigate: (id: string) => void;
  activeSection: string;
}

export const Sidebar = ({
  isOpen,
  onClose,
  navItems,
  instagramIconSrc,
  whatsappIconSrc,
  onNavigate,
  activeSection,
}: SidebarProps) => {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("menu-open");
      document.body.style.overflow = "hidden";
    } else {
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300" 
          onClick={onClose}
        ></div>
      )}

      <div
        className={`
          fixed inset-y-0 right-0 z-50 w-64 md:w-80 bg-bg-card border-l border-primary-gold/15 transition-transform 
          duration-300 ease-out shadow-2xl flex flex-col justify-between p-6
          ${isOpen ? "translate-x-0" : "translate-x-full"}
          lg:hidden`}
      >
        <div>
          {/* Close Button */}
          <div className="flex items-center justify-end mb-4">
            <button 
              onClick={onClose} 
              className="text-primary-gold hover:text-secondary-gold p-2 rounded-full transition-colors duration-200"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <img
              src={logo}
              alt="Logo Império das Ostras"
              className="h-24 w-auto object-contain brightness-110"
            />
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col">
            <ul className="flex flex-col gap-y-4 items-center justify-center">
              {navItems.map((item, key) => (
                <li key={key} className="w-full text-center">
                  <button
                    onClick={() => {
                      onNavigate(item.href);
                      onClose();
                    }}
                    className={`w-full py-2 font-sans text-sm tracking-widest uppercase transition-colors duration-300 ${
                      activeSection === item.href ? "text-primary-gold font-medium" : "text-gray-muted"
                    }`}
                  >
                    {item.text}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* CTA and Socials */}
        <div className="flex flex-col gap-y-4 items-center justify-center mt-auto pb-4">
          <BtnLink
            text="Reservar Mesa"
            href="#reservar"
            onClick={() => {
              onNavigate("#reservar");
              onClose();
            }}
            className="text-bg-dark font-sans text-xs font-semibold tracking-widest uppercase bg-primary-gold hover:bg-secondary-gold px-8 py-3 rounded-none border border-primary-gold w-full text-center transition-all duration-300 shadow-md"
          />
          <div className="flex justify-center gap-x-6 mt-4">
            <BtnIcon
              src={instagramIconSrc}
              href="https://www.instagram.com/imperiodasostrasslz/"
              alt="Instagram Império das Ostras"
              className="w-10 h-10 hover:opacity-80 transition-opacity"
            />
            <BtnIcon
              src={whatsappIconSrc}
              href="https://wa.me/5598991965948"
              alt="WhatsApp Império das Ostras"
              className="w-10 h-10 hover:opacity-80 transition-opacity"
            />
          </div>
        </div>
      </div>
    </>
  );
};
