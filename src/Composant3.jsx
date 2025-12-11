import React, { useState } from 'react';

export default function Composant3({ salaries }) {
  const [serviceInput, setServiceInput] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = () => {
    const filtered = salaries.filter(s => s.service?.nomSer.toLowerCase() === serviceInput.toLowerCase());
    setResults(filtered);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-2">Recherche par service</h1>
      <div className="mb-2">
        <label className="mr-2">Entrer le nom de service</label>
        <input
          type="text"
          value={serviceInput}
          onChange={e => setServiceInput(e.target.value)}
          className="border px-2 py-1 mr-2"
        />
        <input
          type="button"
          value="chercher"
          onClick={handleSearch}
          className="border px-2 py-1 cursor-pointer"
        />
      </div>
      <h3 className="text-lg font-semibold mb-1">Resultat</h3>
      {results.length > 0 ? (
        <ul className="list-disc pl-5">
          {results.map((s, idx) => (
            <li key={idx}>{s.nomSal} {s.prenomSal}</li>
          ))}
        </ul>
      ) : (
        <div>aucun salaries n'est affecte a ce service</div>
      )}
    </div>
  );
}