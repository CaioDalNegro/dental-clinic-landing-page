import DemoNotice from './components/DemoNotice/DemoNotice';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Treatments from "./sections/Treatments/Treatments";
import Team from "./sections/Team/Team";
import Testimonials from "./sections/Testimonials/Testimonials";
import Contact from "./sections/Contact/Contact";

function App() {
  return (
    <>
      <DemoNotice />
      <Header />

      <main>
        <Hero />
        <About />
        <Treatments />
        <Team />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;