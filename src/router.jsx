
import {
  createBrowserRouter,
  Navigate,
  useNavigate,
  useOutletContext,
  useParams
} from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import TicketSelection from "./pages/TicketSelection";
import Login from "./pages/auth/Login";
import Registro from "./pages/auth/Registro";
import Pago from "./pages/pagos/Pago";
import Boleto from "./pages/boletos/Boleto";
import AdminHome from "./pages/admin/AdminHome";
import GestionUsuarios from "./pages/usuarios/GestionUsuarios";
import Reportes from "./pages/reportes/Reportes";
import events from "./data/events";

function InicioRoute() {
  const navigate = useNavigate();

  return (
    <Home onExplorarEventos={() => navigate("/eventos")} />
  );
}

function EventDetailRoute() {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));

  return <EventDetail event={event} />;
}

function TicketSelectionRoute() {
  const { id } = useParams();
  const event = events.find((item) => item.id === Number(id));
  const { usuarioAutenticado, setCompraPendiente } = useOutletContext();
  const navigate = useNavigate();

  return (
    <TicketSelection
      event={event}
      onContinuar={(compra) => {
        setCompraPendiente(compra);

        if (usuarioAutenticado) {
          navigate("/pago");
        } else {
          navigate("/login");
        }
      }}
    />
  );
}

function LoginRoute() {
  const {
    manejarInicioSesion,
    error
  } = useOutletContext();

  const navigate = useNavigate();

  return (
    <Login
      iniciarSesion={manejarInicioSesion}
      irARegistro={() => navigate("/registro")}
      irARecuperar={() => navigate("/recuperar")}
      error={error}
      onSuccess={() => {}}
    />
  );
}

function RegistroRoute() {
  const { registrarUsuario, error } = useOutletContext();
  const navigate = useNavigate();

  return (
    <Registro
      registrarUsuario={registrarUsuario}
      irALogin={() => navigate("/login")}
      error={error}
    />
  );
}

function PagoRoute() {
  const { compraPendiente, finalizarPago } = useOutletContext();
  const navigate = useNavigate();

  if (!compraPendiente) {
    return <Navigate to="/" replace />;
  }

  return (
    <Pago
      compra={compraPendiente}
      pagar={finalizarPago}
      volver={() =>
        navigate(`/eventos/${compraPendiente.eventoId}/tiquetes`)
      }
    />
  );
}

function BoletoRoute() {
  const {
    compraParaMostrar,
    usuarioAutenticado,
    volverAlInicio
  } = useOutletContext();

  if (!compraParaMostrar) {
    return <Navigate to="/" replace />;
  }

  return (
    <Boleto
      compra={compraParaMostrar}
      usuario={usuarioAutenticado}
      volver={volverAlInicio}
    />
  );
}

function AdminRoute() {
  const { usuarioAutenticado } = useOutletContext();
  const navigate = useNavigate();

  if (!usuarioAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (usuarioAutenticado.rol !== "administrador") {
    return <Navigate to="/" replace />;
  }

  return (
    <AdminHome
      usuario={usuarioAutenticado}
      explorarEventos={() => navigate("/eventos")}
      gestionarUsuarios={() => navigate("/admin/usuarios")}
      verReportes={() => navigate("/admin/reportes")}
      cerrarSesion={() => {
        navigate("/login");
      }}
    />
  );
}

function GestionUsuariosRoute() {
  const {
    usuarioAutenticado,
    usuarios,
    actualizarUsuario
  } = useOutletContext();

  const navigate = useNavigate();

  if (!usuarioAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (usuarioAutenticado.rol !== "administrador") {
    return <Navigate to="/" replace />;
  }

  return (
    <GestionUsuarios
      usuarios={usuarios}
      actualizarUsuario={actualizarUsuario}
      volver={() => navigate("/admin")}
    />
  );
}

function ReportesRoute() {
  const { usuarioAutenticado } = useOutletContext();
  const navigate = useNavigate();

  if (!usuarioAutenticado) {
    return <Navigate to="/login" replace />;
  }

  if (usuarioAutenticado.rol !== "administrador") {
    return <Navigate to="/" replace />;
  }

  return <Reportes volver={() => navigate("/admin")} />;
}

function NoEncontrado() {
  const navigate = useNavigate();

  return (
    <main>
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
      <button type="button" onClick={() => navigate("/")}>
        Volver al inicio
      </button>
    </main>
  );
}

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          index: true,
          element: <InicioRoute />
        },
        {
          path: "eventos",
          element: <Events />
        },
        {
          path: "eventos/:id",
          element: <EventDetailRoute />
        },
        {
          path: "eventos/:id/tiquetes",
          element: <TicketSelectionRoute />
        },
        {
          path: "login",
          element: <LoginRoute />
        },
        {
          path: "registro",
          element: <RegistroRoute />
        },
        {
          path: "pago",
          element: <PagoRoute />
        },
        {
          path: "boleto",
          element: <BoletoRoute />
        },
        {
          path: "admin",
          element: <AdminRoute />
        },
        {
          path: "admin/usuarios",
          element: <GestionUsuariosRoute />
        },
        {
          path: "admin/reportes",
          element: <ReportesRoute />
        },
        {
          path: "*",
          element: <NoEncontrado />
        }
      ]
    }
  ],
  {
    basename: "/unify"
  }
);

export default router;
