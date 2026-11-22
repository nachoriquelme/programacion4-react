import { useState, type ChangeEvent } from "react";

export default function Ej4() {
  const [celsius, setCelsius] = useState("35");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCelsius(e.target.value);
  };

  const valorCelsius = Number(celsius);
  const tieneNumeroValido = celsius.trim() !== "" && !Number.isNaN(valorCelsius);
  const fahrenheit = tieneNumeroValido ? (valorCelsius * 9) / 5 + 32 : null;

  return (
    <div>
      <input
        type="number"
        value={celsius}
        onChange={handleChange}
        placeholder="Grados °C"
      />
      <h2>
        {fahrenheit !== null ? `${fahrenheit.toFixed(1)} °F` : "-- °F"}
      </h2>
      {tieneNumeroValido && valorCelsius > 30 && <p>Hace calor</p>}
    </div>
  );
}