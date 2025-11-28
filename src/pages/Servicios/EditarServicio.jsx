import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import {
  getServicioApi,
  updateServicioApi,
  deleteServicioApi
} from "../../api/serviciosApi";

export default function EditarServicio() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    duracionMin: "",
    precio: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const s = await getServicioApi(id);

        setForm({
          nombre: s.nombre || "",
          descripcion: s.descripcion || "",
          duracionMin: s.duracionMin || "",
          precio: s.precio || ""
        });

      } catch (e) {
        console.error("Error cargando servicio:", e);
        alert("No se pudo cargar el servicio");
      }
      setLoading(false);
    }
    load();
  }, [id]);

  function setField(field, value) {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  }

  async function guardarCambios() {

    const payload = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      duracionMin: Number(form.duracionMin),
      precio: Number(form.precio)
    };

    try {
      await updateServicioApi(id, payload);
      alert("Servicio actualizado correctamente");
      navigate("/servicios");
    } catch (e) {
      console.error("Error actualizando:", e);
      alert("Error actualizando servicio");
    }
  }

  async function eliminar() {
    const ok = window.confirm("¿Eliminar servicio?");
    if (!ok) return;

    try {
      await deleteServicioApi(id);
      alert("Servicio eliminado");
      navigate("/servicios");
    } catch (e) {
      console.error("Error eliminando:", e);
      alert("No se pudo eliminar");
    }
  }

  if (loading) return <p className="page">Cargando...</p>;

  return (
    <ProtectedRoute>
      <div className="page fade-in">
        <h2 className="titulo">Editar Servicio</h2>

        <label>Nombre</label>
        <input
          value={form.nombre}
          onChange={(e) => setField("nombre", e.target.value)}
        />

        <label>Descripción</label>
        <textarea
          value={form.descripcion}
          onChange={(e) => setField("descripcion", e.target.value)}
        />

        <label>Duración (minutos)</label>
        <input
          type="number"
          value={form.duracionMin}
          onChange={(e) => setField("duracionMin", e.target.value)}
        />

        <label>Precio</label>
        <input
          type="number"
          value={form.precio}
          onChange={(e) => setField("precio", e.target.value)}
        />

        <button className="btn" onClick={guardarCambios}>
          Guardar Cambios
        </button>

        <button
          className="btn danger"
          onClick={eliminar}
          style={{ marginTop: "10px" }}
        >
          Eliminar Servicio
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
