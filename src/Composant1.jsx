import { useState } from "react";

export default function Composant1() {
  const [matricule, setMatricule] = useState("");
  const [marque, setMarque] = useState("");
  const [dateCirculation, setDateCirculation] = useState("");
  const [couleur, setCouleur] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Gestion Voitures</h1>

      <div className="flex flex-col gap-3 mb-6 w-full">
        <label className="flex flex-col w-full">
          <span className="font-semibold mb-1">Matricule</span>
          <input
            type="text"
            value={matricule}
            onChange={(e) => setMatricule(e.target.value)}
            className="border p-2 rounded"
          />
        </label>
        <br />
        <br />

        <label className="flex flex-col w-full">
          <span className="font-semibold mb-1">Marque</span>
          <select
            value={marque}
            onChange={(e) => setMarque(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="">Choisir une marque</option>
            <option value="Toyota">Toyota</option>
            <option value="BMW">BMW</option>
            <option value="Mercedes">Mercedes</option>
            <option value="Renault">Renault</option>
          </select>
        </label>
        <br />
        <br />

        <label className="flex flex-col w-full">
          <span className="font-semibold mb-1">Date de mise en circulation</span>
          <input
            type="date"
            value={dateCirculation}
            onChange={(e) => setDateCirculation(e.target.value)}
            className="border p-2 rounded"
          />
        </label>
        <br />
        <br />

        <label className="flex flex-col w-full">
          <span className="font-semibold mb-1">Couleur</span>
          <input
            type="text"
            value={couleur}
            onChange={(e) => setCouleur(e.target.value)}
            className="border p-2 rounded"
          />
        </label>
        <br />
        <br />

        <input
          type="button"
          value="Confirmer"
          onClick={handleSubmit}
          className="border p-2 rounded bg-gray-200 cursor-pointer"
        />
      </div>

      {submitted && (
        <div>
          <h2 className="text-xl font-bold mb-2">Recaputilatif des informations</h2>
          <ul className="list-disc pl-6">
            <li>Matricule: {matricule}</li>
            <li>Marque: {marque}</li>
            <li>Date de mise en circulation: {dateCirculation}</li>
            <li>Couleur: {couleur}</li>
          </ul>
        </div>
      )}
    </div>
  );
}
