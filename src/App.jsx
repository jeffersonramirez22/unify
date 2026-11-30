import AdminHome from "./pages/admin/AdminHome";
import Registro from "./pages/auth/Registro";
import {
  Navigate,
  Outlet,
  useNavigate,
  useLocation,
  useParams
} from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Header from "./components/Header";
import TicketSelection from "./pages/TicketSelection";
import Login from "./pages/auth/Login";
import Pago from "./pages/pagos/Pago";
import Boleto from "./pages/boletos/Boleto";
import GestionUsuarios from "./pages/usuarios/GestionUsuarios";
import Reportes from "./pages/reportes/Reportes";
import events from "./data/events";
import { useAuth } from "./hooks/useAuth";


function EventDetailRoute() {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));

  return <EventDetail event={event} />;
}

function TicketSelectionRoute({ onContinuar }) {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));

  return (
    <TicketSelection
      event={event}
      onContinuar={onContinuar}
    />
  );
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [compraPendiente, setCompraPendiente] = useState(null);
  const [compraFinalizada, setCompraFinalizada] = useState(null);

  const {
    usuarios,
    usuario: usuarioAutenticado,
    iniciarSesion,
    registrarUsuario,
    actualizarUsuario,
    cerrarSesion,
    error
  } = useAuth();

  const manejarInicioSesion = (correo, password) => {
    const exito = iniciarSesion(correo, password);

    if (exito) {
      const cuenta = usuarios.find(
        (u) => u.correo.toLowerCase() === correo.toLowerCase()
      );

      if (cuenta?.rol === "administrador") {
        navigate("/admin");
      } else if (compraPendiente) {
        navigate("/pago");
      } else {
        navigate("/eventos");
      }
    }

    return exito;
  };


  function finalizarPago(compra) {
    const compraConfirmada = {
      ...compra,
      cantidad: compra.cantidadTotal,
      codigo: `UN-${Date.now()}-${Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase()}`,
      fecha: new Date().toLocaleDateString()
    };

    // Recuperar las compras anteriores
    let boletosGuardados = [];

    try {
      boletosGuardados = JSON.parse(
        localStorage.getItem("unify_boletos") || "[]"
      );

      if (!Array.isArray(boletosGuardados)) {
        boletosGuardados = [];
      }
    } catch {
      boletosGuardados = [];
    }

    // Guardar la nueva compra
    boletosGuardados.push(compraConfirmada);

    localStorage.setItem(
      "unify_boletos",
      JSON.stringify(boletosGuardados)
    );

    // Actualizar el estado y mostrar el boleto
    setCompraFinalizada(compraConfirmada);

    navigate("/boleto", {
      state: { compra: compraConfirmada }
    });
  }


  function volverAlInicio() {
    setCompraPendiente(null);
    setCompraFinalizada(null);
    navigate("/");
  }

  const compraParaMostrar =
    compraFinalizada || location.state?.compra;
  console.log("COMPRA FINALIZADA:", compraFinalizada);
  console.log("ESTADO DE NAVEGACIÓN:", location.state);
  console.log("COMPRA PARA MOSTRAR:", compraParaMostrar);
  console.log("RUTA ACTUAL:", location.pathname);

  return (
  <>
    <Header
      usuario={usuarioAutenticado}
      cerrarSesion={() => {
        cerrarSesion();
        setCompraPendiente(null);
        navigate("/login");
      }}
    />

    <Outlet
      context={{
        usuarios,
        usuarioAutenticado,
        manejarInicioSesion,
        registrarUsuario,
        actualizarUsuario,
        cerrarSesion,
        error,
        compraPendiente,
        setCompraPendiente,
        finalizarPago,
        compraParaMostrar,
        volverAlInicio
      }}
    />
  </>
);
}
export default App;
