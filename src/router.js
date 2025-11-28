import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

/* CITAS */
import ListaCitas from "./pages/Citas/ListaCitas";
import NuevaCita from "./pages/Citas/NuevaCita";
import EditarCita from "./pages/Citas/EditarCita";

/* CLIENTES */
import ListaClientes from "./pages/Clientes/ListaClientes";
import NuevoCliente from "./pages/Clientes/NuevoCliente";
import EditarCliente from "./pages/Clientes/EditarCliente";
import VerCliente from "./pages/Clientes/VerCliente";

/* SERVICIOS */
import ListaServicios from "./pages/Servicios/ListaServicios";
import NuevoServicio from "./pages/Servicios/NuevoServicio";
import EditarServicio from "./pages/Servicios/EditarServicio";
import VerServicio from "./pages/Servicios/VerServicio";

/* REPORTES */
import DashboardReportes from "./pages/Reportes/Dashboard";

/* AUTH */
import Login from "./pages/Auth/Login";

/* COMPONENTES */
import BottomMenu from "./components/BottomMenu";
import ProtectedRoute from "./components/ProtectedRoute";

/* PAGOS */
import ListaPagos from "./pages/Pagos/ListaPagos";
import NuevoPago from "./pages/Pagos/NuevoPago";
import EditarPago from "./pages/Pagos/EditarPago";

/* USUARIOS */
import ListaUsuarios from "./pages/Usuarios/ListaUsuarios";
import NuevoUsuario from "./pages/Usuarios/NuevoUsuario";
import EditarUsuario from "./pages/Usuarios/EditarUsuario";

function LayoutWithMenu({ children }) {
  const location = useLocation();
  const hideMenu = location.pathname === "/";

  return (
    <>
      {children}
      {!hideMenu && <BottomMenu />}
    </>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <LayoutWithMenu>
        <Routes>

          {/* LOGIN */}
          <Route path="/" element={<Login />} />

          {/* ------------------- CITAS ------------------- */}
          <Route
            path="/citas"
            element={
              <ProtectedRoute><ListaCitas /></ProtectedRoute>
            }
          />
          <Route
            path="/citas/nueva"
            element={
              <ProtectedRoute><NuevaCita /></ProtectedRoute>
            }
          />
          <Route
            path="/citas/editar/:id"
            element={
              <ProtectedRoute><EditarCita /></ProtectedRoute>
            }
          />

          {/* ------------------- CLIENTES ------------------- */}
          <Route
            path="/clientes"
            element={
              <ProtectedRoute><ListaClientes /></ProtectedRoute>
            }
          />
          <Route
  path="/clientes/ver/:id"
  element={
    <ProtectedRoute>
      <VerCliente />
    </ProtectedRoute>
  }
/>

          <Route
            path="/clientes/nuevo"
            element={
              <ProtectedRoute><NuevoCliente /></ProtectedRoute>
            }
          />
          <Route
            path="/clientes/editar/:id"
            element={
              <ProtectedRoute><EditarCliente /></ProtectedRoute>
            }
          />

          {/* ------------------- SERVICIOS ------------------- */}
          <Route
  path="/servicios/ver/:id"
  element={
    <ProtectedRoute>
      <VerServicio />
    </ProtectedRoute>
  }
/>

          <Route
            path="/servicios"
            element={
              <ProtectedRoute><ListaServicios /></ProtectedRoute>
            }
          />
          <Route
            path="/servicios/nuevo"
            element={
              <ProtectedRoute><NuevoServicio /></ProtectedRoute>
            }
          />
          <Route
            path="/servicios/editar/:id"
            element={
              <ProtectedRoute><EditarServicio /></ProtectedRoute>
            }
          />

          {/* ------------------- REPORTES ------------------- */}
          <Route
            path="/reportes"
            element={
              <ProtectedRoute><DashboardReportes /></ProtectedRoute>
            }
          />

          {/* ------------------- PAGOS ------------------- */}
          <Route
            path="/pagos"
            element={
              <ProtectedRoute><ListaPagos /></ProtectedRoute>
            }
          />
          <Route
            path="/pagos/nuevo"
            element={
              <ProtectedRoute><NuevoPago /></ProtectedRoute>
            }
          />
          <Route
            path="/pagos/editar/:id"
            element={
              <ProtectedRoute><EditarPago /></ProtectedRoute>
            }
          />

          {/* ------------------- USUARIOS ------------------- */}
          <Route
            path="/usuarios"
            element={
              <ProtectedRoute><ListaUsuarios /></ProtectedRoute>
            }
          />
          <Route
            path="/usuarios/nuevo"
            element={
              <ProtectedRoute><NuevoUsuario /></ProtectedRoute>
            }
          />
          <Route
            path="/usuarios/editar/:id"
            element={
              <ProtectedRoute><EditarUsuario /></ProtectedRoute>
            }
          />

        </Routes>
      </LayoutWithMenu>
    </BrowserRouter>
  );
}
