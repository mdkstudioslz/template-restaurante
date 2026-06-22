import whatsappIcon from "../../assets/icons/whatsapp_icon.svg";

interface BtnWhatsappProps {
  className?: string;
  dataAos?: string;
  dataAosDelay?: string;
  dataAosDuration?: string;
  displayText?: string;
}

export const BtnWhatsapp = ({
  className = "",
  dataAos,
  dataAosDelay,
  dataAosDuration,
  displayText,
}: BtnWhatsappProps) => {
  const phoneNumber = "+5598992329994"; // Número de telefone no formato internacional
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center lg:gap-4 text-center
        p-4 lg:w-auto rounded-full outline-none relative border-none cursor-pointer
        transform transition duration-200 hover:scale-104 ${className}`}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      data-aos-duration={dataAosDuration}
    >
      <div className="h-8 w-8">
        <img className="h-full w-full" src={whatsappIcon} alt="WhatsApp Icon" />
      </div>
      <span className="text-h-5 color-white">{displayText}</span>
    </a>
  );
};
