import Header from "../components/Header";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact"; 
import AboutMe from "../components/AboutMe";
import Footer from "../components/Footer";
import WhatsappButton from "../components/WhatsappButton";

const Home = () => {
  return (
    <>
      <Header />
      <Hero />
      <Skills />
      <Projects />
      <AboutMe />
      <Contact />
      <WhatsappButton />
      <Footer />
    </>
  );
};

export default Home;