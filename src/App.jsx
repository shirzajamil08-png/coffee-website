import Navbar from './componenets/Navbar'
import Hero from './componenets/Hero';
import About from './componenets/About';
import Menu from './componenets/Menu';
import Gallery from './componenets/Gallery';
import Contact from './componenets/Contact';
import Footer from './componenets/Footer';

function App(){
  return(
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Menu/>
      <Gallery/>
      <Contact/>
      <Footer/>
    </div>
  );
}
export default App;