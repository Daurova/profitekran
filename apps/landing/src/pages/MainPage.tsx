import { Calculator } from "@features/lang-switcher/ui/Calculator/Calculator";
import { OrderSection } from "@features/Order-section/OrderSection";
import { Benefits } from "@shared/ui/Benefits/Benefits";
import { Footer } from "@widgets/Footer/ui/Footer";
// import { Card } from "@shared/ui/Card";
// import { Comparison } from "@widgets/Comparison/ui/Comparison";
import { Header } from "@widgets/header/ui/Header";
import { Hero } from "@widgets/Hero/Hero";
import { Stats } from "@widgets/stats";

export function MainPage() {
  return (
    <>
      <Header/>
      {/* hero */}
      <section className="section">
        <div className="continer" id = "hero">
         <Hero></Hero>
        </div>
        <div className="container" id = "stats">
          <Stats/>
        </div>
         <div className="container" id = "benefits">
          <Benefits/>
        </div>
         <div className="container" id = "comparison">
          {/* <Comparison/> */}
        </div>
        <div className="container" id = "calculator">
          <Calculator/>
        </div>
         <div className="container" id = "order">
          <OrderSection/>
        </div>
      </section>
      {/* остальные секции */}
      <Footer></Footer>
    </>
  );
}
