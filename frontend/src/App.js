import "./App.css";
import About from "./components/About";
import Header from "./header";
import Main from "./home";
import Skills from "./skills";
import Projects from "./projects";
import ContactForm from "./components/ContactForm";
import BackgroundEffect from "./components/BackgroundEffect";

function App() {

  return (
    <div className="App">
      <BackgroundEffect />
      <Header />
      <Main />
      <About />
      <Skills />
      <Projects />
     <ContactForm />

    </div>
  );
}

export default App;
