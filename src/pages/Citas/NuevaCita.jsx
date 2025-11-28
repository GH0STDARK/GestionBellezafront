import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { getClientesApi } from "../../api/clientesApi";
import { getServiciosApi } from "../../api/serviciosApi";
import {
  validarDisponibilidadApi,
  createCitaApi
} from "../../api/citasApi";


// ------------------ NORMALIZADORES -------------------

function normalizarHora(horaRaw) {
  if (!horaRaw || typeof horaRaw !== "string") return "";
  const partes = horaRaw.match(/^(\d{2}):(\d{2})/);
  return partes ? `${partes[1]}:${partes[2]}` : "";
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

function normalizarServicios(lista) {
  return lista.map(s => ({
    id: Number(s.id),
    nombre: s.nombre,
    precio: Number(s.precio ?? 0),
    duracionMin: Number(s.duracionMin ?? s.duracion ?? 0)
  }));
}

// ------------------------------------------------------

export default function NuevaCita() {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [servicios, setServicios] = useState([]);

  const [form, setForm] = useState({
    idCliente: "",
    idUsuario: Number(localStorage.getItem("userId") || 1),
    fechaCita: "",
    horaInicio: "",
    serviciosIds: [],
    notasAdicionales: "",
  });

  const [duracionTotal, setDuracionTotal] = useState(0);
  const [disponibilidad, setDisponibilidad] = useState(null);
  const [loadingDisp, setLoadingDisp] = useState(false);


  // cargar clientes y servicios
  useEffect(() => {
    async function load() {
      const cli = await getClientesApi();
      const serv = await getServiciosApi();

      setClientes(cli || []);
      setServicios(normalizarServicios(serv || []));
    }
    load();
  }, []);

  // Calcular duración total
  useEffect(() => {
    const total = form.serviciosIds
      .map(id => {
        const s = servicios.find(x => x.id === id);
        return s ? s.duracionMin : 0;
      })
      .reduce((a, b) => a + b, 0);

    setDuracionTotal(total);
  }, [form.serviciosIds, servicios]);


  // Validar disponibilidad
  useEffect(() => {
    async function check() {
      setDisponibilidad(null);

      if (!form.fechaCita || !form.horaInicio || duracionTotal === 0)
        return;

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
      } catch (err) {
        console.error("Error disponibilidad:", err);
        setDisponibilidad(false);
      }

      setLoadingDisp(false);
    }

    check();
  }, [form.fechaCita, form.horaInicio, duracionTotal]);


  function toggleServicio(id) {
    setForm(prev => ({
      ...prev,
      serviciosIds: prev.serviciosIds.includes(id)
        ? prev.serviciosIds.filter(x => x !== id)
        : [...prev.serviciosIds, id]
    }));
  }


  async function guardar() {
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

    try {
      await createCitaApi(form);
      navigate("/citas");
    } catch (e) {
      console.error("Error guardando:", e);
      alert("Error creando la cita");
    }
  }


  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">Nueva Cita</h2>

        {/* Cliente */}
        <label>Cliente</label>
        <select
          value={form.idCliente}
          onChange={e => setForm({ ...form, idCliente: Number(e.target.value) })}
        >
          <option value="">-- Seleccionar --</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>
              {c.nombre} {c.apellido}
            </option>
          ))}
        </select>

        {/* Servicios */}
        <label>Servicios</label>
        <div>
          {servicios.map(s => (
            <label key={s.id} style={{ display: "block", marginBottom: 6 }}>
              <input
                type="checkbox"
                checked={form.serviciosIds.includes(s.id)}
                onChange={() => toggleServicio(s.id)}
              />
              {s.nombre} — {s.duracionMin} min — ${s.precio.toLocaleString()}
            </label>
          ))}
        </div>

        {/* Fecha */}
        <label>Fecha</label>
        <input
          type="date"
          value={form.fechaCita}
          onChange={e => setForm({ ...form, fechaCita: e.target.value })}
        />

        {/* Hora */}
        <label>Hora inicio</label>
        <input
          type="time"
          value={form.horaInicio}
          onChange={e => setForm({ ...form, horaInicio: e.target.value })}
        />

        {/* Duración */}
        <p><strong>Duración total:</strong> {duracionTotal} min</p>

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
          onChange={e =>
            setForm({ ...form, notasAdicionales: e.target.value })
          }
        />

        {/* Guardar */}
        <button className="btn" onClick={guardar}>
          Guardar Cita
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
