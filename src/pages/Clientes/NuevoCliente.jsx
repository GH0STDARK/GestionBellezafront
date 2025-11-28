import { useState } from "react";
import { apiPost } from "../../api/apiClient";
import { useNavigate } from "react-router-dom";
import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

export default function NuevoCliente() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    email: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function guardar() {
    if (!form.nombre || !form.apellido) {
      alert("Nombre y apellido son obligatorios.");
      return;
    }

    try {
      await apiPost("/Cliente", form, true);
      alert("Cliente registrado exitosamente.");
      navigate("/clientes");
    } catch (e) {
      console.error(e);
      alert("Error guardando cliente.");
    }
  }

  return (
    <ProtectedRoute>
      <div className="page">
        <h2 className="titulo">➕ Nuevo Cliente</h2>

        <label>Nombre</label>
        <input name="nombre" value={form.nombre} onChange={handleChange} />

        <label>Apellido</label>
        <input name="apellido" value={form.apellido} onChange={handleChange} />

        <label>Teléfono</label>
        <input name="telefono" value={form.telefono} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <button className="btn" onClick={guardar}>
          Guardar Cliente
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
