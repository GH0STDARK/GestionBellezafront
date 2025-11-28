import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { apiGet } from "../../api/apiClient";
import { getCitasApi } from "../../api/citasApi";

export default function VerServicio() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [servicio, setServicio] = useState(null);
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        // Obtener datos del servicio
        const srv = await apiGet(`/Servicio/${id}`, true);
        setServicio(srv);

        // Obtener todas las citas
        const todasCitas = await getCitasApi();

        // Filtrar citas donde este servicio fue usado
        const coincidencias = todasCitas.filter((cita) =>
          (cita.servicios || []).some((s) => s.id === Number(id))
        );

        setCitas(coincidencias);
      } catch (e) {
        console.error("Error cargando servicio:", e);
        alert("No se pudo cargar el servicio");
      }

      setLoading(false);
    }

    load();
  }, [id]);

  if (loading)
    return (
      <ProtectedRoute>
        <div className="page">
          <p>Cargando servicio...</p>
        </div>
      </ProtectedRoute>
    );

  if (!servicio)
    return (
      <ProtectedRoute>
        <div className="page">
          <p>No se encontró el servicio.</p>
        </div>
      </ProtectedRoute>
    );

  // Estadísticas
  const vecesUsado = citas.length;
  const totalGanado = citas.reduce((sum, cita) => {
    const s = cita.servicios.find((x) => x.id === Number(id));
    return sum + (s ? Number(s.precio || 0) : 0);
  }, 0);

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">💄 Servicio</h2>

        {/* Información del servicio */}
        <div className="card card-glass">
          <h3>🧾 Información</h3>
          <p><strong>Nombre:</strong> {servicio.nombre}</p>
          <p><strong>Precio:</strong> ${Number(servicio.precio).toLocaleString()}</p>
          <p><strong>Duración:</strong> {servicio.duracionMin} min</p>
          <p><strong>Descripción:</strong> {servicio.descripcion || "Sin descripción"}</p>
        </div>

        {/* Botones rápidos */}
        <div className="card card-glass" style={{ textAlign: "center" }}>
          <button className="btn" onClick={() => navigate(`/servicios/editar/${id}`)}>
            ✏️ Editar servicio
          </button>

          <button
            className="btn"
            style={{ marginTop: 8 }}
            onClick={() => navigate(`/citas/nueva?servicioId=${id}`)}
          >
            ➕ Crear cita con este servicio
          </button>
        </div>

        {/* Estadísticas */}
        <div className="card card-glass">
          <h3>📊 Estadísticas</h3>
          <p><strong>Veces usado:</strong> {vecesUsado}</p>
          <p><strong>Total generado:</strong> ${totalGanado.toLocaleString()}</p>
        </div>

        {/* Lista de citas donde se usó */}
        <div className="card card-glass">
          <h3>📅 Citas donde aplica</h3>

          {citas.length === 0 ? (
            <p>Este servicio aún no se ha usado.</p>
          ) : (
            citas.map((c) => (
              <div
                key={c.id}
                className="card card-clickable"
                onClick={() => navigate(`/citas/editar/${c.id}`)}
              >
                <p><strong>{c.fechaCita}</strong> - {c.horaInicio.slice(0, 5)}</p>
                <p><strong>Cliente:</strong> {c.nombreCliente} {c.apellidoCliente}</p>
              </div>
            ))
          )}
        </div>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
