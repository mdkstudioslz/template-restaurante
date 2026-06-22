import { useEffect } from "react";
import { Navbar } from "./layout/Navbar";
import { Footer } from "./layout/Footer";
import { BtnFloatWhatsapp } from "./shared/BtnFloatWhatsapp";

interface LayoutProps {
  title: string;
  children: React.ReactNode;
}

export const Layout = ({ title, children }: LayoutProps) => {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <Navbar />
      <BtnFloatWhatsapp
        dataAos="fade-up"
        dataAosAnchor="top-bottom"
        dataAosDelay="1000"
      />
      <main className="flex flex-col overflow-hidden">{children}</main>
      <Footer />
    </>
  );
};
