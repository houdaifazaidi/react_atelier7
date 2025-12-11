import React from "react";

export default function Composant2({ salaries }) {
  return (
    !salaries || salaries.length === 0 ? (
      <div className="p-4">aucun salarie a afficher</div>
    ) : (
    <div className="p-4">
        <h1>Les salaries:</h1>
      <table className="min-w-full border text-left text-sm">
        <thead>
          <tr>
            <th className="border px-2 py-1">Nom</th>
            <th className="border px-2 py-1">Prénom</th>
            <th className="border px-2 py-1">Fonction</th>
            <th className="border px-2 py-1">Service</th>
          </tr>
        </thead>
        <tbody>
          {salaries && salaries.map((s, idx) => (
            <tr key={idx}>
              <td className="border px-2 py-1">{s.nomSal}</td>
              <td className="border px-2 py-1">{s.prenomSal}</td>
              <td className="border px-2 py-1">{s.fonction}</td>
              <td className="border px-2 py-1">{s.service?.nomSer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    )
  );
}
