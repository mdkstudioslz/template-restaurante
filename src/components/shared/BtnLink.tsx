interface BtnLinkProps {
  href: string;
  target?: string;
  text: string;
  className?: string;
  textClassName?: string;
  onClick?: () => void;

  dataAos?: string;
  dataAosDelay?: string;
  dataAosDuration?: string;
}

export const BtnLink = ({
  href,
  target,
  text,
  className,
  textClassName,
  onClick,
  dataAos,
  dataAosDelay,
  dataAosDuration,
}: BtnLinkProps) => {
  return (
    <a
      href={href}
      className={`outline-none 
        relative cursor-pointer transform transition 
        duration-200 hover:scale-104 ${className}`}
      onClick={onClick}
      target={target}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
      data-aos-duration={dataAosDuration}
    >
      <span className={`${textClassName}`}>{text}</span>
    </a>
  );
};
