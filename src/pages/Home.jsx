import PageLayout from "../components/layout/PageLayout/PageLayout.jsx";
import Hero from "../components/sections/Hero/Hero.jsx";
import Trust from "../components/sections/Trust/Trust.jsx";
import Services from "../components/sections/Services/Services.jsx";
import Projects from "../components/sections/Projects/Projects.jsx";
import Benefits from "../components/sections/Benefits/Benefits.jsx";
import About from "../components/sections/About/About.jsx";
import Process from "../components/sections/Process/Process.jsx";
import Reviews from "../components/sections/Reviews/Reviews.jsx";
import Area from "../components/sections/Area/Area.jsx";
import Faq from "../components/sections/Faq/Faq.jsx";
import Contact from "../components/sections/Contact/Contact.jsx";

function Home() {
  return (
    <PageLayout>
      <Hero />
      <Trust />
      <Services />
      <Projects />
      <Benefits />
      <About />
      <Process />
      <Reviews />
      <Area />
      <Faq />
      <Contact />
    </PageLayout>
  );
}

export default Home;
