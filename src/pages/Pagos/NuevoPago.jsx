// src/pages/Pagos/NuevoPago.jsx
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { getCitasApi } from "../../api/citasApi";
import { createPagoApi } from "../../api/pagosApi";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function NuevoPago() {
  const navigate = useNavigate();
  const query = useQuery();

  const [citas, setCitas] = useState([]);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    idCita: "",
    monto: 0,
    metodoPago: "",
    estado: "registrado",
    notas: ""
  });

  useEffect(() => {
    async function load() {
      try {
        const res = await getCitasApi();
        setCitas(res || []);

        const citaIdFromQuery = query.get("citaId");
        if (citaIdFromQuery) {
          setForm((prev) => ({
            ...prev,
            idCita: Number(citaIdFromQuery)
          }));
        }
      } catch (e) {
        console.error("Error cargando citas:", e);
      }
    }
    load();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "monto" ? Number(value) : value
    }));
  }

  async function guardar() {
    if (!form.idCita || !form.monto || !form.metodoPago) {
      alert("Completa los campos obligatorios.");
      return;
    }

    setSaving(true);
    try {
      await createPagoApi(form);
      alert("Pago registrado correctamente.");
      navigate("/pagos");
    } catch (e) {
      console.error("Error creando pago:", e);
      alert("Error creando pago.");
    }
    setSaving(false);
  }

  return (
    <ProtectedRoute>
      <div className="page">
        <h2 className="titulo">Nuevo Pago</h2>

        <label>Cita asociada</label>
        <select
          name="idCita"
          value={form.idCita}
          onChange={handleChange}
        >
          <option value="">-- Seleccionar cita --</option>
          {citas.map((c) => (
            <option key={c.id} value={c.id}>
              Cita #{c.id} — {c.nombreCliente} {c.apellidoCliente} — {c.fechaCita} {String(c.horaInicio).slice(0, 5)}
            </option>
          ))}
        </select>

        <label>Monto</label>
        <input
          name="monto"
          type="number"
          value={form.monto}
          onChange={handleChange}
        />

        <label>Método de pago</label>
        <select
          name="metodoPago"
          value={form.metodoPago}
          onChange={handleChange}
        >
          <option value="">-- Seleccionar --</option>
          <option value="efectivo">Efectivo</option>
          <option value="transferencia">Transferencia</option>
          <option value="nequi">Nequi</option>
          <option value="daviplata">Daviplata</option>
          <option value="tarjeta">Tarjeta</option>
        </select>

        <label>Estado</label>
        <select
          name="estado"
          value={form.estado}
          onChange={handleChange}
        >
          <option value="registrado">Registrado</option>
          <option value="confirmado">Confirmado</option>
          <option value="anulado">Anulado</option>
        </select>

        <label>Notas / Observaciones</label>
        <textarea
          name="notas"
          value={form.notas}
          onChange={handleChange}
        />

        <button
          className="btn"
          onClick={guardar}
          disabled={saving}
        >
          {saving ? "Guardando..." : "Guardar pago"}
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
