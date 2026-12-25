import Image from "next/image";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { wpFetch } from "@/lib/wp";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">  
        <Hero />    
        <About /> 
        <Skills />
        <Projects />  
        <Experience />   
        <Contact  />
      </main>
      <Footer />
    </>
  );
}
