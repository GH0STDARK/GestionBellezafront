// src/pages/Citas/EditarCita.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { getPagosPorCitaApi } from "../../api/pagosApi";
import { getClientesApi } from "../../api/clientesApi";
import { getServiciosApi } from "../../api/serviciosApi";
import {
  getCitaApi,
  validarDisponibilidadApi,
  updateEstadoCitaApi
} from "../../api/citasApi";

import { apiPut } from "../../api/apiClient";

// ---------- Helpers ----------

function normalizarHora(horaRaw) {
  if (!horaRaw || typeof horaRaw !== "string") return "";
  const match = horaRaw.match(/^(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : "";
}

function normalizarServicios(lista) {
  return (lista || []).map((s) => ({
    id: Number(s.id),
    nombre: s.nombre,
    precio: Number(s.precio ?? 0),
    duracionMin: Number(s.duracionMin ?? s.duracion ?? 0),
  }));
}

function sumarHora(hora, minutos) {
  if (!hora || !hora.includes(":")) return "";
  const [h, m] = hora.split(":").map(Number);
  if (isNaN(h) || isNaN(m)) return "";

  const totalMin = h * 60 + m + minutos;
  const hh = Math.floor(totalMin / 60) % 24;
  const mm = totalMin % 60;

  return `${hh.toString().padStart(2, "0")}:${mm.toString().padStart(2, "0")}`;
}

// -------------------------------

export default function EditarCita() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [pagos, setPagos] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loadingDisp, setLoadingDisp] = useState(false);

  const [form, setForm] = useState({
    idCliente: "",
    idUsuario: Number(localStorage.getItem("userId") || 1),
    fechaCita: "",
    horaInicio: "",
    serviciosIds: [],
    notasAdicionales: "",
    estado: ""
  });

  const [duracionTotal, setDuracionTotal] = useState(0);
  const [disponibilidad, setDisponibilidad] = useState(null);

  // Cargar clientes, servicios, cita y pagos de la cita
  useEffect(() => {
    async function load() {
      try {
        const [cli, serv, cita, pagosCita] = await Promise.all([
          getClientesApi(),
          getServiciosApi(),
          getCitaApi(id),
          getPagosPorCitaApi(id)
        ]);

        setClientes(cli || []);
        setServicios(normalizarServicios(serv || []));
        setPagos(pagosCita || []);

        setForm({
          idCliente: cita.idCliente,
          idUsuario: cita.idUsuario,
          fechaCita: cita.fechaCita,
          horaInicio: normalizarHora(cita.horaInicio),
          serviciosIds: cita.serviciosIds || [],
          notasAdicionales: cita.notasAdicionales || "",
          estado: cita.estado || "pendiente"
        });
      } catch (e) {
        console.error("❌ Error cargando cita:", e);
        alert("Error cargando datos.");
      }

      setLoading(false);
    }

    load();
  }, [id]);

  // Calcular duración total
  useEffect(() => {
    if (servicios.length === 0) return;

    const total = form.serviciosIds
      .map((idServ) => {
        const s = servicios.find((x) => x.id === idServ);
        return s ? s.duracionMin : 0;
      })
      .reduce((a, b) => a + b, 0);

    setDuracionTotal(total);
  }, [form.serviciosIds, servicios]);

  // Validar disponibilidad
  useEffect(() => {
    async function check() {
      setDisponibilidad(null);

      if (!form.fechaCita || !form.horaInicio || duracionTotal === 0) return;

      const horaFin = sumarHora(form.horaInicio, duracionTotal);
      if (!horaFin) return;

      setLoadingDisp(true);

      try {
        const res = await validarDisponibilidadApi({
          usuarioId: form.idUsuario,
          fecha: form.fechaCita,
          horaInicio: form.horaInicio,
          horaFin
        });

        setDisponibilidad(res.disponible);
      } catch (e) {
        console.error("❌ Error validando disponibilidad:", e);
        setDisponibilidad(false);
      }

      setLoadingDisp(false);
    }

    check();
  }, [form.fechaCita, form.horaInicio, duracionTotal, form.idUsuario]);

  function toggleServicio(idServ) {
    setForm((prev) => ({
      ...prev,
      serviciosIds: prev.serviciosIds.includes(idServ)
        ? prev.serviciosIds.filter((x) => x !== idServ)
        : [...prev.serviciosIds, idServ],
    }));
  }

  async function guardarCambios() {
    if (!form.idCliente || !form.fechaCita || !form.horaInicio) {
      alert("Completa todos los campos.");
      return;
    }

    if (duracionTotal === 0) {
      alert("Selecciona servicios.");
      return;
    }

    if (disponibilidad === false) {
      alert("El horario no está disponible.");
      return;
    }

    const payload = {
      idCliente: form.idCliente,
      idUsuario: form.idUsuario,
      fechaCita: form.fechaCita,
      horaInicio: form.horaInicio,
      serviciosIds: form.serviciosIds,
      notasAdicionales: form.notasAdicionales
    };

    try {
      await apiPut(`/Cita/${id}`, payload, true);
      alert("Cita actualizada correctamente.");
      navigate("/citas");
    } catch (e) {
      console.error("❌ Error actualizando cita:", e);
      alert("Error actualizando.");
    }
  }

  async function actualizarEstado(nuevoEstado) {
    try {
      await updateEstadoCitaApi(id, nuevoEstado);
      setForm((f) => ({ ...f, estado: nuevoEstado }));
      alert("Estado actualizado.");
    } catch (e) {
      console.error(e);
      alert("Error cambiando estado.");
    }
  }

  if (loading) return <p className="page">Cargando...</p>;

  return (
    <ProtectedRoute>
      <div className="page">
        <h2 className="titulo">Editar Cita</h2>

        {/* Cliente */}
        <label>Cliente</label>
        <select
          value={form.idCliente}
          onChange={(e) =>
            setForm({ ...form, idCliente: Number(e.target.value) })
          }
        >
          <option value="">-- Seleccionar --</option>
          {clientes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre} {c.apellido}
            </option>
          ))}
        </select>

        {/* Servicios */}
        <label>Servicios</label>
        <div>
          {servicios.map((s) => (
            <label key={s.id} style={{ display: "block", marginBottom: 6 }}>
              <input
                type="checkbox"
                checked={form.serviciosIds.includes(s.id)}
                onChange={() => toggleServicio(s.id)}
              />
              {s.nombre} — {s.duracionMin} min — $
              {s.precio.toLocaleString()}
            </label>
          ))}
        </div>

        {/* Fecha */}
        <label>Fecha</label>
        <input
          type="date"
          value={form.fechaCita}
          onChange={(e) =>
            setForm({ ...form, fechaCita: e.target.value })
          }
        />

        {/* Hora */}
        <label>Hora inicio</label>
        <input
          type="time"
          value={form.horaInicio}
          onChange={(e) =>
            setForm({ ...form, horaInicio: e.target.value })
          }
        />

        {/* Duración */}
        <p>
          <strong>Duración total:</strong> {duracionTotal} min
        </p>

        {/* Disponibilidad */}
        {loadingDisp && <p>Validando disponibilidad...</p>}
        {disponibilidad === true && (
          <p style={{ color: "green" }}>Horario disponible ✔</p>
        )}
        {disponibilidad === false && (
          <p style={{ color: "red" }}>Horario NO disponible ✘</p>
        )}

        {/* Notas */}
        <label>Notas adicionales</label>
        <textarea
          value={form.notasAdicionales}
          onChange={(e) =>
            setForm({ ...form, notasAdicionales: e.target.value })
          }
        />

        {/* Estado */}
        <label>Estado</label>
        <div style={{ marginBottom: 10 }}>
          <strong>{form.estado}</strong>
        </div>

        <button
          className="btn"
          style={{ background: "#ff82a9", marginBottom: 10 }}
          onClick={() =>
            actualizarEstado(
              form.estado === "pendiente" ? "completada" : "pendiente"
            )
          }
        >
          Cambiar Estado
        </button>

        {/* PAGOS DE LA CITA */}
        <div className="card card-glass" style={{ marginTop: 20 }}>
          <h3>💰 Pagos de la cita</h3>

          {pagos.length === 0 && <p>No hay pagos registrados.</p>}

          {pagos.map((p) => (
            <div key={p.id} className="pago-item">
              <p>
                <strong>Monto:</strong>{" "}
                ${Number(p.monto || 0).toLocaleString()}
              </p>
              <p>
                <strong>Método:</strong> {p.metodoPago || p.metodo}
              </p>
              <p>
                <strong>Estado:</strong> {p.estado || "registrado"}
              </p>
              <button
                className="btn btn-secondary"
                onClick={() => navigate(`/pagos/editar/${p.id}`)}
              >
                Editar
              </button>
            </div>
          ))}

          <button
            className="btn"
            style={{ marginTop: 10, background: "#d63384" }}
            onClick={() => navigate(`/pagos/nuevo?citaId=${id}`)}
          >
            ➕ Registrar pago
          </button>
        </div>

        {/* Guardar */}
        <button className="btn" onClick={guardarCambios}>
          Guardar Cambios
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
