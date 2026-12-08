import './App.css'
import About from './Components/About/About';
import Brand from './Components/Brand/Brand';
import Footer from './Components/Footer/Footer';
import Gallery from './Components/Gallery/Gallery';
import Hero from './Components/Hero/Hero';
import Nav from './Components/Nav/Nav';
import Services from './Components/Services/Services';
import Stories from './Components/Stories/Stories';

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Gallery />
      <Stories />
      <About />
      <Services />
      <Brand />
      <Footer />
    </>
  )
}

export default App
