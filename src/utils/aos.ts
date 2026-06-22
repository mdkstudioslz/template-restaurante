import AOS from "aos";
import "aos/dist/aos.css";

// Declaração global para que o TypeScript reconheça 'window.AOS'
declare global {
  interface Window {
    AOS?: typeof AOS;
  }
}

/**
 * Inicializa a biblioteca AOS com configurações básicas.
 */
export const initAOS = () => {
  AOS.init({
    duration: 1000,
    easing: "ease-in-out",
    once: false,
    offset: 30,
  });
};

/**
 * Refresca o AOS para recalcular posições dos elementos.
 * Útil quando o layout da página muda dinamicamente (ex: carregamento de conteúdo, redimensionamento).
 * Garante compatibilidade com SSR verificando 'window' antes de executar.
 */
export const refreshAOS = () => {
  // Verifica se está no navegador e se AOS está disponível antes de tentar o refresh.
  if (typeof window !== "undefined" && window.AOS) {
    window.AOS.refresh();
  }
};
