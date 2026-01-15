import React, { useRef } from 'react'
import Navigation from './Navigation.jsx'
import Hero from './Hero.jsx'
import Services from './Services.jsx'
import About from './About.jsx'
import Footer from './Footer.jsx'
function App() {
  const aboutRef = useRef(null);

  const scrollToAbout = () => {
    if (aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navigation onAboutClick={scrollToAbout} />
      <Hero/>
      <Services/>
      <About refProp={aboutRef} />
      <Footer/>
    </>
  )
}

export default App
