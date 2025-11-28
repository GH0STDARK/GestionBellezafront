import { useEffect, useState } from "react";
import { getCitasApi } from "../../api/citasApi";
import BottomMenu from "../../components/BottomMenu";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useNavigate } from "react-router-dom";

export default function ListaCitas() {
  const navigate = useNavigate();
  const [citas, setCitas] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await getCitasApi();
        setCitas(res || []);
      } catch (e) {
        console.error("Error cargando citas:", e);
      }
    }
    load();
  }, []);

  const citasFiltradas = citas.filter((c) =>
    c.nombreCliente?.toLowerCase().includes(search.toLowerCase())
  );

  const badgeColor = {
    pendiente: "#ffcc00",
    completada: "#4caf50",
    cancelada: "#f44336"
  };

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">📅 Citas</h2>

        <input
          type="text"
          className="input"
          placeholder="Buscar por cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="lista">
          {citasFiltradas.map((c) => (
            <div
              key={c.id}
              className="card card-glass"
              onClick={() => navigate(`/citas/editar/${c.id}`)}
              style={{ cursor: "pointer" }}
            >
              <h3>{c.nombreCliente} {c.apellidoCliente}</h3>
              <p>⏰ {c.horaInicio} - {c.horaFin}</p>
              <p>📅 {c.fechaCita}</p>

              <span
                style={{
                  padding: "6px 12px",
                  color: "#fff",
                  borderRadius: "8px",
                  background: badgeColor[c.estado] || "#999",
                  fontSize: ".85rem",
                }}
              >
                {c.estado.toUpperCase()}
              </span>
            </div>
          ))}

          {citasFiltradas.length === 0 && <p>No hay citas para mostrar.</p>}
        </div>

        <button
          className="btn"
          onClick={() => navigate("/citas/nueva")}
          style={{ marginTop: 20 }}
        >
          ➕ Nueva Cita
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
