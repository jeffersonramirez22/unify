
import { QRCodeSVG } from "qrcode.react";
import logoUnify from "../../assets/logo-unify.png";
import "./Boleto.css";

function Boleto({ compra, usuario, volver }) {
  if (!compra) {
    return (
      <main className="boleto-container">
        <section className="boleto-card">
          <h1>No hay boletos disponibles</h1>
          <button
            type="button"
            className="boleto-boton"
            onClick={volver}
          >
            Volver al inicio
          </button>
        </section>
      </main>
    );
  }

  const datosQR = JSON.stringify({
    codigo: compra.codigo,
    evento: compra.evento,
    zonas: compra.zonas,
    cantidadTotal: compra.cantidadTotal,
    total: compra.total,
  });

  return (
    <main className="boleto-container">
      <section className="boleto-card">

        <div className="boleto-exito">
          <span aria-hidden="true">✓</span>
          <h1>¡Compra exitosa!</h1>
          <p>Tu pago de demostración fue aprobado.</p>
        </div>

        <div className="boleto-detalle">

          <header
            className="boleto-encabezado"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: "20px 0"
            }}
          >
            <img
              className="boleto-logo"
              src={logoUnify}
              alt="Logo UNiFY"
            />
          </header>

          <div className="boleto-separador" />

          <h3>{compra.evento}</h3>
          <p>{compra.lugar}</p>
          <p>{compra.fechaEvento}</p>

          <div className="boleto-info">

            <div>
              <small>Asistente</small>
              <strong>
                {usuario?.nombre || "Usuario UNiFY"}
              </strong>
            </div>

            <div>
              <small>Cantidad de boletos</small>
              <strong>{compra.cantidadTotal}</strong>
            </div>

            <div>
              <small>Zonas seleccionadas</small>
              {compra.zonas.map((zona) => (
                <strong key={zona.id}>
                  {zona.nombre} x {zona.cantidad} — $
                  {Number(zona.subtotal).toFixed(2)}
                </strong>
              ))}
            </div>

            <div>
              <small>Subtotal</small>
              <strong>
                ${Number(compra.subtotal).toFixed(2)}
              </strong>
            </div>

            <div>
              <small>Cargo por servicio</small>
              <strong>
                ${Number(compra.cargoServicio).toFixed(2)}
              </strong>
            </div>

            <div>
              <small>Total pagado</small>
              <strong>
                ${Number(compra.total).toFixed(2)}
              </strong>
            </div>

            <div>
              <small>Código de compra</small>
              <strong>{compra.codigo}</strong>
            </div>

            <div>
              <small>Fecha de compra</small>
              <strong>
                {compra.fecha ||
                  new Date().toLocaleDateString()}
              </strong>
            </div>

          </div>

          <div className="boleto-qr">
            <div className="boleto-qr-marco">
              <QRCodeSVG
                value={datosQR}
                size={180}
                level="H"
                bgColor="#FFFFFF"
                fgColor="#243B64"
                includeMargin={true}
              />

              <strong className="boleto-qr-pie">
                TU EXPERIENCIA UNIFY
              </strong>
            </div>

            <small>Escanea tu código de boleto</small>
          </div>

          <p className="boleto-nota">
            Presenta este boleto como comprobante
            de tu compra.
          </p>

        </div>

        <button
          type="button"
          className="boleto-boton"
          onClick={volver}
        >
          Volver al inicio
        </button>

      </section>
    </main>
  );
}

export default Boleto;
