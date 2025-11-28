import { useEffect, useState } from "react";
import { getClientesApi } from "../../api/clientesApi";
import BottomMenu from "../../components/BottomMenu";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useNavigate } from "react-router-dom";

export default function ListaClientes() {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await getClientesApi();
        setClientes(res || []);
      } catch (e) {
        console.error("Error cargando clientes:", e);
      }
    }
    load();
  }, []);

  const clientesFiltrados = clientes.filter((c) =>
    `${c.nombre} ${c.apellido}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ProtectedRoute>
      <div className="page">

        <h2 className="titulo">👥 Clientes</h2>

        {/* Buscador */}
        <input
          type="text"
          className="input"
          placeholder="Buscar cliente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Lista */}
        <div className="lista">
          {clientesFiltrados.map((c) => (
            <div
              className="card card-glass cliente-item"
              key={c.id}
onClick={() => navigate(`/clientes/ver/${c.id}`)}
            >
              <h3>{c.nombre} {c.apellido}</h3>
              <p>📞 {c.telefono || "Sin teléfono"}</p>
              <p>📧 {c.email || "Sin correo"}</p>
            </div>
          ))}

          {clientesFiltrados.length === 0 && (
            <p>No se encontraron clientes.</p>
          )}
        </div>

        <button
          className="btn"
          style={{ marginTop: 20 }}
          onClick={() => navigate("/clientes/nuevo")}
        >
          ➕ Nuevo Cliente
        </button>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
