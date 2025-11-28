import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { apiGet } from "../../api/apiClient";
import { getCitasApi } from "../../api/citasApi";
import { getPagosPorCitaApi } from "../../api/pagosApi";

export default function VerCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cliente, setCliente] = useState(null);
  const [citas, setCitas] = useState([]);
  const [pagos, setPagos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        // Cargar cliente
        const cli = await apiGet(`/Cliente/${id}`, true);
        setCliente(cli);

        // Todas las citas
        const todasCitas = await getCitasApi();
        const citasCliente = todasCitas.filter((c) => c.idCliente == id);
        setCitas(citasCliente);

        // Cargar pagos de todas sus citas
        let pagosAcumulados = [];
        for (const cita of citasCliente) {
          const pagosCita = await getPagosPorCitaApi(cita.id);
          pagosAcumulados = [...pagosAcumulados, ...pagosCita];
        }

        setPagos(pagosAcumulados);
      } catch (err) {
        console.error("Error cargando perfil del cliente:", err);
        alert("Error cargando el cliente");
      }

      setLoading(false);
    }

    load();
  }, [id]);

  if (loading)
    return (
      <ProtectedRoute>
        <div className="page">
          <p>Cargando...</p>
        </div>
      </ProtectedRoute>
    );

  if (!cliente)
    return (
      <ProtectedRoute>
        <div className="page">
          <p>No se encontró el cliente.</p>
        </div>
      </ProtectedRoute>
    );

  const totalGastado = pagos.reduce(
    (sum, p) => sum + Number(p.monto || 0),
    0
  );

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">👤 Cliente</h2>

        {/* Datos del cliente */}
        <div className="card card-glass">
          <h3>🧾 Información</h3>
          <p><strong>Nombre:</strong> {cliente.nombre} {cliente.apellido}</p>
          <p><strong>Email:</strong> {cliente.email}</p>
          <p><strong>Teléfono:</strong> {cliente.telefono || "No registrado"}</p>
          <p><strong>Notas:</strong> {cliente.notas || "Sin notas"}</p>
        </div>

        {/* Botones rápidos */}
        <div className="card card-glass" style={{ textAlign: "center" }}>
          <button className="btn" onClick={() => navigate(`/clientes/editar/${id}`)}>
            ✏️ Editar cliente
          </button>

          <button className="btn" style={{ marginTop: 8 }}
            onClick={() => navigate(`/citas/nueva?clienteId=${id}`)}>
            ➕ Crear nueva cita
          </button>
        </div>

        {/* Citas */}
        <div className="card card-glass">
          <h3>📅 Citas ({citas.length})</h3>

          {citas.length === 0 ? (
            <p>No tiene citas registradas.</p>
          ) : (
            citas.map((c) => (
              <div
                key={c.id}
                className="card card-clickable"
                onClick={() => navigate(`/citas/editar/${c.id}`)}
              >
                <p>
                  <strong>{c.fechaCita}</strong> — {c.horaInicio.slice(0, 5)}
                </p>
                <p>Estado: {c.estado}</p>
              </div>
            ))
          )}
        </div>

        {/* Pagos */}
        <div className="card card-glass">
          <h3>💰 Pagos ({pagos.length})</h3>

          <p><strong>Total gastado:</strong> ${totalGastado.toLocaleString()}</p>

          {pagos.length === 0 ? (
            <p>No tiene pagos registrados.</p>
          ) : (
            pagos.map((p) => (
              <div
                key={p.id}
                className="card card-clickable"
                onClick={() => navigate(`/pagos/editar/${p.id}`)}
              >
                <p><strong>Monto:</strong> ${p.monto.toLocaleString()}</p>
                <p><strong>Método:</strong> {p.metodoPago}</p>
                <p><strong>Fecha:</strong> {p.fechaPago || "Sin fecha"}</p>
              </div>
            ))
          )}
        </div>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
