// src/pages/Pagos/ListaPagos.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";
import { getPagosApi } from "../../api/pagosApi";

export default function ListaPagos() {
  const navigate = useNavigate();
  const [pagos, setPagos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await getPagosApi();
        setPagos(res || []);
      } catch (e) {
        console.error("Error cargando pagos:", e);
        alert("Error cargando pagos");
      }
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="page">
          <h2 className="titulo">Pagos</h2>
          <p>Cargando...</p>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="page">
        <h2 className="titulo">Pagos</h2>

        <button
          className="btn"
          style={{ marginBottom: 12 }}
          onClick={() => navigate("/pagos/nuevo")}
        >
          ➕ Nuevo Pago
        </button>

        {pagos.length === 0 && <p>No hay pagos registrados.</p>}

        {pagos.map((p) => (
          <div
            key={p.id}
            className="card card-glass"
            onClick={() => navigate(`/pagos/editar/${p.id}`)}
            style={{ cursor: "pointer" }}
          >
            <p><strong>Monto:</strong> ${Number(p.monto || 0).toLocaleString()}</p>
            <p><strong>Método:</strong> {p.metodoPago || p.metodo}</p>
            <p><strong>Estado:</strong> {p.estado || "registrado"}</p>
            {p.fechaPago && (
              <p><strong>Fecha:</strong> {p.fechaPago.toString().slice(0, 10)}</p>
            )}
          </div>
        ))}

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
