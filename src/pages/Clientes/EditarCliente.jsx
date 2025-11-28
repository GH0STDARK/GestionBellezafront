import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiGet, apiPut, apiDelete } from "../../api/apiClient";
import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

export default function EditarCliente() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    email: ""
  });

  useEffect(() => {
    async function load() {
      try {
        const data = await apiGet(`/Cliente/${id}`, true);
        setForm(data);
      } catch (e) {
        console.error(e);
        alert("Error cargando cliente.");
      }
    }
    load();
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function guardarCambios() {
    try {
      await apiPut(`/Cliente/${id}`, form, true);
      alert("Cliente actualizado.");
      navigate("/clientes");
    } catch (e) {
      console.error(e);
      alert("Error actualizando.");
    }
  }

  async function eliminarCliente() {
    if (!window.confirm("¿Eliminar este cliente?")) return;

    try {
      await apiDelete(`/Cliente/${id}`, true);
      alert("Cliente eliminado.");
      navigate("/clientes");
    } catch (e) {
      console.error(e);
      alert("Error eliminando.");
    }
  }

  return (
    <ProtectedRoute>
      <div className="page">
        <h2 className="titulo">✏️ Editar Cliente</h2>

        <label>Nombre</label>
        <input name="nombre" value={form.nombre} onChange={handleChange} />

        <label>Apellido</label>
        <input name="apellido" value={form.apellido} onChange={handleChange} />

        <label>Teléfono</label>
        <input name="telefono" value={form.telefono} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <button className="btn" onClick={guardarCambios}>
          Guardar Cambios
        </button>

        <button
          className="btn danger"
          style={{ marginTop: 10, backgroundColor: "#ff4d4d" }}
          onClick={eliminarCliente}
        >
          Eliminar Cliente
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
