import whatsappIcon from "../../assets/icons/whatsapp_icon.svg";
interface BtnFloatWhatsappProps {
  className?: string;
  dataAos?: string;
  dataAosDelay?: string;
  dataAosDuration?: string;
  dataAosAnchor?: string;
}

export const BtnFloatWhatsapp = ({
  className = "",
  dataAos,
  dataAosDelay,
  dataAosDuration,
  dataAosAnchor,
}: BtnFloatWhatsappProps) => {
  const phoneNumber = "5598991965948";
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Botão para WhatsApp"
      className={`whatsappFloatButton hover:scale-120 transition-transform duration-200 ${className}`}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      data-aos-duration={dataAosDuration}
      data-aos-anchor-placement={dataAosAnchor}
    >
      <img src={whatsappIcon} alt="WhatsApp" className="w-9 h-9" />
    </a>
  );
};
