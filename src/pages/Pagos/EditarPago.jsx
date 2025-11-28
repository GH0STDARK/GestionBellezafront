import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";
import { getPagoApi, updatePagoApi, deletePagoApi } from "../../api/pagosApi";
import { getCitasApi } from "../../api/citasApi";

export default function EditarPago() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pago, setPago] = useState(null);
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [pagoRes, citasRes] = await Promise.all([
          getPagoApi(id),
          getCitasApi()
        ]);

        setPago(pagoRes);
        setCitas(citasRes || []);
      } catch (err) {
        console.error("Error cargando pago:", err);
        alert("Error cargando datos del pago");
      }
      setLoading(false);
    }

    load();
  }, [id]);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="page">
          <p>Cargando pago...</p>
        </div>
      </ProtectedRoute>
    );
  }

  if (!pago) {
    return (
      <ProtectedRoute>
        <div className="page">
          <p>No se encontró el pago.</p>
        </div>
      </ProtectedRoute>
    );
  }

  // Helpers para mostrar info de la cita relacionada (si existe campo idCita / citaId)
  function getCitaTexto() {
    const citaId = pago.idCita || pago.citaId;
    if (!citaId) return "Sin cita asociada";
    const c = citas.find(c => c.id === citaId);
    if (!c) return `Cita #${citaId}`;
    const nombre = `${c.nombreCliente || ""} ${c.apellidoCliente || ""}`.trim();
    const fecha = c.fechaCita || c.fecha || "";
    const hora = (c.horaInicio || "").toString().slice(0, 5);
    return `${nombre || "Cliente"} — ${fecha} ${hora}`;
  }

  // Cambiar campos del pago (solo algunos comunes)
  function setField(field, value) {
    setPago(prev => ({
      ...prev,
      [field]: value
    }));
  }

  async function guardar() {
    setSaving(true);
    try {
      // Enviamos TODO el objeto pago, modificado
      await updatePagoApi(pago.id, pago);
      alert("Pago actualizado correctamente");
      navigate("/pagos");
    } catch (err) {
      console.error("Error actualizando pago:", err);
      alert("Error actualizando pago");
    }
    setSaving(false);
  }

  async function eliminar() {
    const ok = window.confirm("¿Seguro que deseas eliminar este pago?");
    if (!ok) return;

    try {
      await deletePagoApi(pago.id);
      alert("Pago eliminado");
      navigate("/pagos");
    } catch (err) {
      console.error("Error eliminando pago:", err);
      alert("No se pudo eliminar el pago");
    }
  }

  return (
    <ProtectedRoute>
      <div className="page page--centered">
        <div className="card card--shadow">
          <h2 className="titulo">Editar Pago</h2>

          {/* Info de la cita */}
          <div className="field-group">
            <label>Cita asociada</label>
            <p className="field-readonly">{getCitaTexto()}</p>
          </div>

          {/* Monto (si existe el campo en el DTO) */}
          {"monto" in pago && (
            <div className="field-group">
              <label>Monto</label>
              <input
                type="number"
                value={pago.monto || 0}
                onChange={(e) => setField("monto", Number(e.target.value))}
              />
            </div>
          )}

          {/* Método de pago */}
          <div className="field-group">
            <label>Método de pago</label>
            <select
              value={pago.metodoPago || pago.metodo || ""}
              onChange={(e) =>
                setField("metodoPago" in pago ? "metodoPago" : "metodo", e.target.value)
              }
            >
              <option value="">-- Seleccionar --</option>
              <option value="efectivo">Efectivo</option>
              <option value="transferencia">Transferencia</option>
              <option value="nequi">Nequi</option>
              <option value="daviplata">Daviplata</option>
              <option value="tarjeta">Tarjeta</option>
            </select>
          </div>

          {/* Estado (si existe) */}
          {"estado" in pago && (
            <div className="field-group">
              <label>Estado</label>
              <select
                value={pago.estado || "registrado"}
                onChange={(e) => setField("estado", e.target.value)}
              >
                <option value="registrado">Registrado</option>
                <option value="confirmado">Confirmado</option>
                <option value="anulado">Anulado</option>
              </select>
            </div>
          )}

          {/* Notas u observaciones si existe el campo */}
          {"notas" in pago && (
            <div className="field-group">
              <label>Notas / Observaciones</label>
              <textarea
                value={pago.notas || ""}
                onChange={(e) => setField("notas", e.target.value)}
              />
            </div>
          )}

          <div className="actions">
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => navigate("/pagos")}
            >
              Cancelar
            </button>

            <button
              className="btn btn-danger"
              type="button"
              onClick={eliminar}
            >
              Eliminar
            </button>

            <button
              className="btn"
              type="button"
              onClick={guardar}
              disabled={saving}
            >
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </div>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
