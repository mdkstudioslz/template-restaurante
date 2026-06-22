import "aos/dist/aos.css";
import { useEffect } from "react";
import { initAOS } from "./utils/aos";
import { Layout } from "./components/Layout";
import { About } from "./sections/About";
import { History1 } from "./sections/History1";
import { History2 } from "./sections/History2";
import { Hero } from "./sections/Hero";
import { Dishes } from "./sections/Dishes";
import { Units } from "./sections/Units";
import { Contact } from "./sections/Contact";

function AccessTracker() {
  useEffect(() => {
    function getDeviceId() {
      let id = localStorage.getItem("device_id");

      if (!id) {
        id = crypto.randomUUID(); // cria ID único para o dispositivo
        localStorage.setItem("device_id", id);
      }

      return id;
    }

    async function registrarAcesso() {
      try {
        const deviceId = getDeviceId();

        await fetch("https://starBlinkinsightsv1.starblink.com.br/api/acessos", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": "266db2ddfdc45b291d113b40c413a936e22badd8a66daae38859018d13370150",
          },
          body: JSON.stringify({
            pagina: window.location.pathname,
            userAgent: navigator.userAgent,
            deviceId,
          }),
        });

      } catch (error) {
        console.error("Erro ao registrar acesso:", error);
      }

      console.log("Acesso registrado");
    }

    registrarAcesso();

    // envia atualização a cada 5 minutos
    const interval = setInterval(registrarAcesso, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return null;
}

function App() {
  useEffect(() => {
    initAOS();
  }, []);

  return (
    <>
      <Layout title="Império das Ostras - O Sabor do Mar em Sua Mesa">
        <AccessTracker />
        <Hero id="home" />
        <About id="sobre-nos" />
        <Dishes id="cardapio" />
        <History1 id="promocoes" />
        <Units id="unidades" />
        <History2 id="galeria" />
        <Contact id="reservar" />
      </Layout>
    </>
  );
}

export default App;
