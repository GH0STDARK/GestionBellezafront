import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { getServiciosApi } from "../../api/serviciosApi";

export default function ListaServicios() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const res = await getServiciosApi();
        setServicios(res || []);
      } catch (error) {
        console.error("Error cargando servicios:", error);
      }
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <p className="page">Cargando servicios...</p>;

  return (
    <ProtectedRoute>
      <div className="page fade-in">
        <h2 className="titulo">Servicios</h2>

        <button
          className="btn"
          onClick={() => navigate("/servicios/nuevo")}
          style={{ marginBottom: "15px" }}
        >
          Nuevo Servicio
        </button>

        <div className="list-container">
          {servicios.map((s) => (
            <div
              key={s.id}
              className="card clickable"
onClick={() => navigate(`/servicios/ver/${s.id}`)}
            >
              <h3>{s.nombre}</h3>
              <p>{s.descripcion}</p>
              <p>
                <strong>Duración:</strong> {s.duracionMin} min
              </p>
              <p>
                <strong>Precio:</strong> ${s.precio.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
