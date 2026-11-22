import { useState } from "react";

export default function Ej3() {
  const [visible, setVisible] = useState(false);

  const pregunta = "¿Qué es JSX?";
  const respuesta =
    "Una sintaxis que permite escribir estructura parecida a HTML dentro de JavaScript. Se transforma en llamadas a funciones de React.";

  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "16px", maxWidth: "420px" }}>
      <h3>{pregunta}</h3>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar respuesta" : "Mostrar respuesta"}
      </button>
      {visible && <p>{respuesta}</p>}
    </div>
  );
}