import { useNavigate } from "react-router-dom";
import { logout } from "../auth";

export default function BottomMenu() {
  const navigate = useNavigate();

  const salir = () => {
    logout();
    navigate("/");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        backgroundColor: "#ffeef7",
        borderTop: "1px solid #ffd6e8",
        display: "flex",
        justifyContent: "space-around",
        padding: "10px 0",
        zIndex: 999,
      }}
    >
      <button onClick={() => navigate("/citas")} style={btnStyle}>
        Citas
      </button>

      <button onClick={() => navigate("/clientes")} style={btnStyle}>
        Clientes
      </button>

      <button onClick={() => navigate("/servicios")} style={btnStyle}>
        Servicios
      </button>

      <button onClick={() => navigate("/reportes")} style={btnStyle}>
        Reportes
      </button>

      <button
        onClick={salir}
        style={{
          ...btnStyle,
          color: "#ff4f6a",
          fontWeight: "bold",
        }}
      >
        Salir
      </button>
    </div>
  );
}

const btnStyle = {
  backgroundColor: "transparent",
  border: "none",
  color: "#555",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
};
