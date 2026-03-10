import { useState } from "react";
import "./App.css";

function Bouton(props) {
  return (
    <button
      onClick={props.Onclick}
      className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-blue-600 hover:text-white transition font-medium shadow-sm"
    >
      {props.texte}
    </button>
  );
}

function App() {
  const [taches, setTaches] = useState([]);
  const [saisie, setSaisie] = useState("");
  const [filtres, setFiltres] = useState("Toutes");

  function Saisie(e) {
    setSaisie(e.target.value);
  }

  function Ajouter(e) {
    //  if (saisie.trim() === "") return;
    e.preventDefault();
    setTaches([{ id: Date.now(), titre: saisie, statut: false }, ...taches]);
    setSaisie("");
  }

  function Supprimer(index) {
    setTaches(taches.filter((i) => index !== i.id));
  }

  function ModifierStatut(id) {
    setTaches(
      taches.map((element) =>
        element.id === id ? { ...element, statut: !element.statut } : element,
      ),
    );
  }

  let tachesFiltres = taches;

  if (filtres === "Actives") {
    tachesFiltres = taches.filter((tache) => tache.statut === false);
  } else if (filtres === "Terminées") {
    tachesFiltres = taches.filter((tache) => tache.statut === true);
  }

  let tachestermines = taches.filter((tache) => tache.statut === true).length;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-8 space-y-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Gestionnaire de tâches
        </h1>

        <form className="flex gap-3" onSubmit={Ajouter}>
          <input
            type="text"
            name="champ"
            value={saisie}
            //  onKeyDown={(e) => e.key === "Enter" && Ajouter()}
            onChange={Saisie}
            placeholder="Ajouter une tâche..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            //  onClick={Ajouter}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md"
          >
            Ajouter
          </button>
        </form>

        <div className="flex justify-center gap-3">
          <Bouton texte="Toutes" Onclick={() => setFiltres("Toutes")} />
          <Bouton texte="Actives" Onclick={() => setFiltres("Actives")} />
          <Bouton texte="Terminées" Onclick={() => setFiltres("Terminées")} />
        </div>

        <ul className="space-y-3">
          {tachesFiltres.map((tache) => (
            <li
              key={tache.id}
              className="flex items-center justify-between bg-gray-50 border rounded-lg px-4 py-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <input
                  aria-label="Marquer la tache comme terminée !"
                  title="Marquer comme terminée !"
                  type="checkbox"
                  checked={tache.statut}
                  onChange={() => ModifierStatut(tache.id)}
                  className="w-5 h-5 accent-blue-600"
                />

                <span
                  className={`text-gray-700 ${
                    tache.statut ? "line-through text-gray-400" : ""
                  }`}
                >
                  {tache.titre}
                </span>
              </div>

              <button
                onClick={() => Supprimer(tache.id)}
                className="text-red-500 hover:text-red-700 font-medium"
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>

        <div className="text-center text-gray-600 font-medium border-t pt-4">
          Tâches terminées :{" "}
          <span className="font-bold text-blue-600">{tachestermines}</span>
        </div>
      </div>
    </div>
  );
}

export default App;
