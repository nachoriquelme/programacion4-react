import { useState, type SubmitEvent } from "react";

interface ItemCompra {
  id: number;
  texto: string;
}

export function Ej5() {
  const [texto, setTexto] = useState("");
  const [items, setItems] = useState<ItemCompra[]>([]);

  function agregarItem(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const limpio = texto.trim();
    if (limpio === "") return;

    const nuevo: ItemCompra = {
      id: Date.now() + Math.random(),
      texto: limpio,
    };

    setItems([...items, nuevo]);
    setTexto("");
  }

  function eliminar(id: number) {
    setItems(items.filter((i) => i.id !== id));
  }

  return (
    <div>
      <form
        onSubmit={agregarItem}
        style={{ display: "flex", gap: "8px"}}
      >
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ej: yerba"
        />
        <button type="submit">Agregar</button>
      </form>

      {items.length === 0 ? (
        <p>No hay nada para comprar</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id} style={{ marginTop: "8px" }}>
              {item.texto}{" "}
              <button type="button" onClick={() => eliminar(item.id)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}