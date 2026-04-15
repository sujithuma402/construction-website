import Header from './components/Header'
import Hero from './components/Hero';
import Services from './Services';
import Projects from './components/Pojects';
import About from './components/About';
import Contact from './components/Contact';
import './App.css'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero/>
      <Services/>
      <Projects/>
      <About/>
      <Contact/>
    </div>
  );
}

export default App;