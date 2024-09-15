import { useState } from 'react';

import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { TitleBlock } from './components/TitleBlock/TitleBlock';
import { ServicesBlock } from './components/ServicesBlock/ServicesBlock';
import { OurTeamBlock } from './components/OurTeamBlock/OurTeamBlock';
import { ContactsBlock } from './components/ContactsBlock/ContactsBlock';
import { WhyChooseUsBlock } from './components/WhyChooseUsBlock/WhyChooseUsBlock';
import { Billboard } from './components/Billboard/Billboard';

import styles from './App.module.css';

function App() {
  const [activeNav, setActiveNav] = useState(0);

  return (
    <>
      <Header activeNav={activeNav} setActiveNav={setActiveNav} />
      <main className={styles.main}>
        <TitleBlock activeNav={activeNav} setActiveNav={setActiveNav} />
        <WhyChooseUsBlock activeNav={activeNav} setActiveNav={setActiveNav} />
        <ServicesBlock activeNav={activeNav} setActiveNav={setActiveNav} />
        <Billboard activeNav={activeNav} />
        <OurTeamBlock activeNav={activeNav} setActiveNav={setActiveNav} />
        <ContactsBlock activeNav={activeNav} setActiveNav={setActiveNav} />
      </main>
      <Footer />
    </>
  );
}

export default App;
