import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import { createUsuarioApi } from "../../api/usuariosApi";

export default function NuevoUsuario() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    rol: "usuario"
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function crear() {
    if (!form.nombre || !form.email || !form.password) {
      alert("Completa los campos obligatorios.");
      return;
    }

    try {
      await createUsuarioApi(form);
      alert("Usuario creado exitosamente.");
      navigate("/usuarios");
    } catch (e) {
      alert("Error creando usuario.");
    }
  }

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">Nuevo Usuario</h2>

        <label>Nombre</label>
        <input name="nombre" value={form.nombre} onChange={handleChange} />

        <label>Apellido</label>
        <input name="apellido" value={form.apellido} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Contraseña</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />

        <label>Rol</label>
        <select name="rol" value={form.rol} onChange={handleChange}>
          <option value="admin">Administrador</option>
          <option value="usuario">Usuario</option>
        </select>

        <button className="btn" onClick={crear}>
          Crear Usuario
        </button>

      </div>
    </ProtectedRoute>
  );
}
