import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getUsuarioApi, updateUsuarioApi, deleteUsuarioApi } from "../../api/usuariosApi";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function EditarUsuario() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    rol: "usuario"
  });

  useEffect(() => {
    async function load() {
      try {
        const u = await getUsuarioApi(id);
        setForm(u);
      } catch (e) {
        alert("Error cargando usuario.");
      }
    }
    load();
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function guardar() {
    try {
      await updateUsuarioApi(id, form);
      alert("Usuario actualizado.");
      navigate("/usuarios");
    } catch (e) {
      alert("Error actualizando usuario.");
    }
  }

  async function eliminar() {
    const ok = window.confirm("¿Eliminar usuario?");
    if (!ok) return;

    try {
      await deleteUsuarioApi(id);
      navigate("/usuarios");
    } catch (e) {
      alert("Error eliminando usuario.");
    }
  }

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">Editar Usuario</h2>

        <label>Nombre</label>
        <input name="nombre" value={form.nombre} onChange={handleChange} />

        <label>Apellido</label>
        <input name="apellido" value={form.apellido} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Rol</label>
        <select name="rol" value={form.rol} onChange={handleChange}>
          <option value="admin">Administrador</option>
          <option value="usuario">Usuario</option>
        </select>

        <button className="btn" onClick={guardar}>Guardar Cambios</button>

        <button
          className="btn danger"
          style={{ backgroundColor: "#ff4d4d", marginTop: 10 }}
          onClick={eliminar}
        >
          Eliminar Usuario
        </button>

      </div>
    </ProtectedRoute>
  );
}
