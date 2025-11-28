import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiPost } from "../../api/apiClient";
import { saveToken, saveUser } from "../../auth";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    correo: "",
    password: ""
  });

  async function iniciarSesion() {
    try {
      console.log("Enviando login:", form);

      const resp = await apiPost("/Auth/login", {
        email: form.correo,
        password: form.password
      });

      console.log("RESP:", resp);

      // Validar token
      if (!resp.token) {
        alert("La API no devolvió token");
        return;
      }

      // Guardar token y datos del usuario
      saveToken(resp.token);
      saveUser({
        id: resp.id,
        nombreCompleto: resp.nombreCompleto,
        email: resp.email,
        rol: resp.rol
      });

      navigate("/citas");

    } catch (error) {
      console.error("Error login:", error);
      alert("Credenciales incorrectas o error en el servidor");
    }
  }

  return (
    <div className="page" style={{ padding: 20, maxWidth: 400, margin: "auto" }}>
      <h2 style={{ color: "#ff82a9", textAlign: "center" }}>Iniciar Sesión</h2>

      <label>Correo</label>
      <input
        type="email"
        value={form.correo}
        onChange={(e) => setForm({ ...form, correo: e.target.value })}
      />

      <label>Contraseña</label>
      <input
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button
        className="btn"
        style={{
          backgroundColor: "#ff82a9",
          color: "white",
          padding: "12px",
          borderRadius: "8px",
          marginTop: "10px",
          width: "100%",
          fontWeight: "bold"
        }}
        onClick={iniciarSesion}
      >
        Entrar
      </button>
    </div>
  );
}
