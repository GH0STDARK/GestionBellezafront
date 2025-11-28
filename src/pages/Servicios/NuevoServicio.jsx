import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createServicioApi } from "../../api/serviciosApi";
import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

export default function NuevoServicio() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    duracionMin: "",
    precio: ""
  });

  function setField(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function guardar() {
    if (!form.nombre || !form.duracionMin || !form.precio) {
      alert("Completa todos los campos obligatorios");
      return;
    }

    const payload = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      duracionMin: Number(form.duracionMin),
      precio: Number(form.precio)
    };

    try {
      await createServicioApi(payload);
      alert("Servicio creado correctamente.");
      navigate("/servicios");
    } catch (err) {
      console.error("Error creando servicio", err);
      alert("No se pudo crear el servicio.");
    }
  }

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">Nuevo Servicio</h2>

        <label>Nombre *</label>
        <input
          value={form.nombre}
          onChange={(e) => setField("nombre", e.target.value)}
        />

        <label>Descripción</label>
        <textarea
          value={form.descripcion}
          onChange={(e) => setField("descripcion", e.target.value)}
        />

        <label>Duración (minutos) *</label>
        <input
          type="number"
          value={form.duracionMin}
          onChange={(e) => setField("duracionMin", e.target.value)}
        />

        <label>Precio *</label>
        <input
          type="number"
          value={form.precio}
          onChange={(e) => setField("precio", e.target.value)}
        />

        <button className="btn" onClick={guardar}>
          Guardar
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
