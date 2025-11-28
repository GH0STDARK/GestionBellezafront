import { useEffect, useState } from "react";

import ProtectedRoute from "../../components/ProtectedRoute";
import BottomMenu from "../../components/BottomMenu";

import { getCitasApi } from "../../api/citasApi";
import { getClientesApi } from "../../api/clientesApi";
import { getServiciosApi } from "../../api/serviciosApi";
import { getPagosApi } from "../../api/pagosApi";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function DashboardReportes() {
  const [citas, setCitas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [pagos, setPagos] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [citasRes, clientesRes, serviciosRes, pagosRes] = await Promise.all([
          getCitasApi(),
          getClientesApi(),
          getServiciosApi(),
          getPagosApi()
        ]);

        setCitas(citasRes || []);
        setClientes(clientesRes || []);
        setServicios(serviciosRes || []);
        setPagos(pagosRes || []);
      } catch (err) {
        console.error("Error cargando dashboard:", err);
      }

      setLoading(false);
    }

    load();
  }, []);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="page">
          <h2 className="titulo">Reportes</h2>
          <p>Cargando...</p>
        </div>
      </ProtectedRoute>
    );
  }

  const hoy = new Date().toISOString().slice(0, 10);

  // -----------------------------------------
  // 1) CITAS DE HOY
  // -----------------------------------------
  const citasHoy = citas.filter((c) => c.fechaCita === hoy);

  // -----------------------------------------
  // 2) INGRESOS REALES DEL DÍA (PAGOS)
  // -----------------------------------------
  const ingresosHoy = pagos
    .filter((p) => p.fechaPago?.slice(0, 10) === hoy && p.estado === "confirmado")
    .reduce((sum, p) => sum + (p.monto || 0), 0);

  // -----------------------------------------
  // 3) SERVICIOS MÁS VENDIDOS
  // -----------------------------------------
  const serviciosCount = {};

  citas.forEach((c) => {
    (c.serviciosIds || []).forEach((id) => {
      serviciosCount[id] = (serviciosCount[id] || 0) + 1;
    });
  });

  const serviciosData = Object.entries(serviciosCount).map(([id, ventas]) => ({
    name: servicios.find((s) => s.id === Number(id))?.nombre || "Servicio",
    ventas,
  }));

  // -----------------------------------------
  // 4) CLIENTES FRECUENTES
  // -----------------------------------------
  const clienteCount = {};

  citas.forEach((c) => {
    clienteCount[c.idCliente] = (clienteCount[c.idCliente] || 0) + 1;
  });

  const clientesData = Object.entries(clienteCount)
    .map(([id, count]) => {
      const cli = clientes.find((c) => c.id === Number(id));
      return {
        name: cli ? `${cli.nombre} ${cli.apellido}` : "Cliente",
        citas: count,
      };
    })
    .sort((a, b) => b.citas - a.citas - a.citas)
    .slice(0, 5);

  const COLORS = ["#d63384", "#f06595", "#cc5de8", "#845ef7", "#5c7cfa"];

  return (
    <ProtectedRoute>
      <div className="page">
        <h2 className="titulo">📊 Reportes del Salón</h2>

        {/* REPORTE DEL DÍA */}
        <div className="card card-glass">
          <h3>📅 Hoy ({hoy})</h3>
          <p><strong>Citas:</strong> {citasHoy.length}</p>
          <p><strong>Ingresos (Pagos confirmados):</strong> ${ingresosHoy.toLocaleString()}</p>
        </div>

        {/* SERVICIOS MÁS VENDIDOS */}
        <div className="card card-glass">
          <h3>💄 Servicios más vendidos</h3>

          {serviciosData.length === 0 ? (
            <p>No hay datos aún</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={serviciosData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ventas" fill="#d63384" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* CLIENTES FRECUENTES */}
        <div className="card card-glass">
          <h3>👑 Clientes frecuentes</h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={clientesData}
                dataKey="citas"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {clientesData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* RESUMEN GENERAL */}
        <div className="card card-glass">
          <h3>📌 Resumen general</h3>
          <p><strong>Total clientes:</strong> {clientes.length}</p>
          <p><strong>Total servicios:</strong> {servicios.length}</p>
          <p><strong>Total citas:</strong> {citas.length}</p>
          <p><strong>Total pagos:</strong> {pagos.length}</p>
        </div>

        <BottomMenu />
      </div>
    </ProtectedRoute>
  );
}
