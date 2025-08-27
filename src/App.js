import logo from './logo.svg';
import './App.css';
import Header from './components/header';
import Summary from './components/summary';
import Education from './components/education';
import Skills from './components/skills';
import Certification from './components/certification';
import Hob from './components/Hob-In';
import Projects from './components/Projects';
import styles from './App.css';
function App() {
  return (
    <div className='container'>

   
    <div className={styles.body}>
      <div className={styles.cv}>
       <Header/>
       <Summary/>
       <Education/>
       <Skills/>
       <Certification/>
       <Hob/>
       <Projects/>

       </div>
    </div>
     </div>
  );
}

export default App;
