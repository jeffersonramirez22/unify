
import "./AdminHome.css";

function AdminHome({
  usuario,
  explorarEventos,
  gestionarUsuarios,
  verReportes,
  cerrarSesion
}) {
  return (
    <main className="admin-home">
      <section className="admin-bienvenida">
        <h1>¡Bienvenido a UNiFY!</h1>

        <h2>
          {usuario?.nombre || "Administrador UNiFY"}
        </h2>

        <p className="admin-rol">
          Rol: administrador
        </p>

        <p className="admin-descripcion">
          Descubre nuevas experiencias y disfruta tus eventos favoritos.
        </p>

        <div className="admin-opciones">
          <button onClick={explorarEventos}>
            Explorar eventos
          </button>

          <button onClick={gestionarUsuarios}>
            Gestionar usuarios
          </button>

          <button onClick={verReportes}>
            Reportes y analítica
          </button>

          <button onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      </section>
    </main>
  );
}

export default AdminHome;
