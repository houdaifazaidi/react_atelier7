import { useState, useEffect } from 'react';
import Composant1 from './Composant1';
import Composant2 from './Composant2';
import Composant3 from './Composant3';
import { salaries as mockSalaries } from './mocks/salaries';
import axios from 'axios';
import './App.css';

function App() {
  const [salaries, setSalaries] = useState([]);

    useEffect(() => {
    // simulate API fetch (InfinityFree don't allow using API)
    setTimeout(() => {
      setSalaries(mockSalaries);
    }, 500);
  }, []);

  return (
    <>
      <Composant1 />
      <Composant2 salaries={salaries} />
      <Composant3 salaries={salaries} />
    </>
  );
}

export default App;
