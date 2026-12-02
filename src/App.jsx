import { useEffect, useState } from "react";

// Vacío en desarrollo: el proxy de Vite (vite.config.js) reenvía al backend.
const API_URL = import.meta.env.VITE_API_URL || "";

export default function App() {
  const [estado, setEstado] = useState("verificando");

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((respuesta) => (respuesta.ok ? respuesta.json() : Promise.reject()))
      .then((datos) => setEstado(datos.status === "ok" ? "conectado" : "error"))
      .catch(() => setEstado("error"));
  }, []);

  const mensajes = {
    verificando: "Verificando conexión con la API…",
    conectado: "API conectada correctamente.",
    error: "No se pudo conectar con la API. Revisa que el backend esté en ejecución.",
  };

  return (
    <main className="contenedor">
      <h1>NOVARO'S</h1>
      <p>Sistema de control de asistencia, tareas, producción y pagos.</p>
      <p className={`estado estado-${estado}`}>{mensajes[estado]}</p>
    </main>
  );
}
