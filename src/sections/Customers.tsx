import { useEffect } from "react";
import cliente1 from "../assets/imgs/cliente1.png";
import cliente2 from "../assets/imgs/cliente2.png";
import cliente3 from "../assets/imgs/cliente3.png";

interface CustomersProps {
  id: string;
}

export const Customers = ({ id }: CustomersProps) => {

  useEffect(() => {
    if (typeof window !== "undefined" && window.AOS) {
      window.AOS.refresh();
    }
  }, []);

  const depoimentos = [
    {
      nome: "Thaynara V.",
      tempo: "um mês atrás",
      texto:
        "Ambiente aconchegante, pratos variados, churrasco, sobremesa. Excelente!",
      link: "https://maps.app.goo.gl/kZfMUeDyYjLoYexQ6",
      bg: "bg-[#F49708]",
      avatar: cliente1,
    },
    {
      nome: "Waldihene Muniz",
      tempo: "11 meses atrás",
      texto:
        "Ambiente aconchegante, cheio de detalhes, amplo estacionamento e excelente atendimento. O banquete é cheio de detalhes, como o arroz de leite que me remete à infância.",
      link: "https://maps.app.goo.gl/4HBWtajD7ZXJP8xk8",
      bg: "bg-[#DE620B]",
      avatar: cliente2,
    },
    {
      nome: "Allan Pereira",
      tempo: "12 meses atrás",
      texto:
        "Comida maravilhosa, autêntica e com muitas opções. Ótimo atendimento e ambiente. Recomendo!",
      link: "https://maps.app.goo.gl/Gs7GuaPMcLYWqcm5A",
      bg: "bg-[#4F7A15]",
      avatar: cliente3,
    },
  ];

  return (
    <section
      id={id}
      className="w-full py-20 px-6 flex flex-col items-center scroll-mt-30"
    >
      <h2
        className="text-6xl md:text-8xl bahiana-regular text-primary text-center"
        data-aos="fade-up"
        data-aos-duration="900"
        data-aos-delay="100"
      >
        NOSSOS <span className="text-[#F49708]">CLIENTES</span>
      </h2>

      <p
        className="uppercase bahianita-regular text-4xl md:text-5xl text-secondary"
        data-aos="fade-up"
        data-aos-duration="900"
        data-aos-delay="100"
      >
        veja o que o povo tá dizendo!
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 max-w-6xl">

        {depoimentos.map((d, i) => (

          <a
            key={i}
            href={d.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${d.bg} rounded-sm p-8 text-white flex flex-col gap-5 shadow-lg hover:scale-105 transition duration-300 ease-in-out`}
            data-aos="fade-up"
            data-aos-duration="900"
            data-aos-delay={i * 200}
          >

            <div className="flex items-center gap-4">

              <img
                src={d.avatar}
                alt={d.nome}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div className="flex flex-col flex-1">

                <h3 className="font-bold text-lg">
                  {d.nome}
                </h3>

                <p className="text-sm opacity-80">
                  {d.tempo}
                </p>

              </div>

              <div className="flex gap-1 text-white text-sm">
                ★★★★★
              </div>

            </div>

            <p className="leading-6 text-sm md:text-base">
              {d.texto}
            </p>

            <span className="text-sm underline opacity-90">
              Ver no Google Maps
            </span>

          </a>

        ))}

      </div>
    </section>
  );
};