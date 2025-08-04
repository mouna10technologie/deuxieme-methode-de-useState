import { useState } from "react";

function Compteur() {
  let [compteur, setCompteur] = useState(0);
  let incrementer = () => {
    return setCompteur(compteur + 1);
  };

  let decrementer = () => {
    return setCompteur(compteur - 1);
  };

  return (
    <>
      <div>
        <h1>Compteur:{compteur}</h1>

        <button onClick={incrementer}>incrementer</button>
        <button onClick={decrementer}>decrementer</button>
      </div>
    </>
  );
}
export default Compteur;
