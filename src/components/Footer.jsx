import React from "react";
import "./Footer.css";

// 1. IMPORTA TUS ARCHIVOS PDF
// Asegúrate que la ruta './assets/docs/...' sea correcta.
import docUno from "../assets/docs/JKC.pdf";
import docDos from "../assets/docs/Manual de usuario-Inventory jkc .pdf";
// import docTres from "./assets/docs/documento_tres.pdf";

function Footer() {
  return (
    // Cambiamos a main-footer para tener estilos más flexibles
    <footer className="main-footer">
      <div className="footer-content">
        {/* Sección de Información General */}
        <div className="footer-info">
          <h3>Agradecimientos</h3>
          <p>
            Graacia en gran parte a camilo por ayudarnos a encntar un camino al
            backend
          </p>
          {/* Aquí puedes añadir un mapa o más información */}
        </div>

        {/* ⬅️ CLAVE: Sección de Documentos Descargables */}
        <div className="footer-downloads">
          <h3>Documentación de Proyecto</h3>
          {/* ⬅️ CLAVE: Nuevo contenedor para la fila de íconos/documentos */}
          <div className="document-list">
            {/* DOCUMENTO 1 */}
            <a
              href={docUno}
              download="Especificacion_RF.pdf"
              className="document-link"
            >
              <div className="document-icon">
                {/* Ícono de PDF (usando un Emoji simple para evitar dependencias) */}
                📄
              </div>
              <p>JKC</p>
            </a>

            {/* DOCUMENTO 2 */}
            <a
              href={docDos}
              download="Manual_Usuario.pdf"
              className="document-link"
            >
              <div className="document-icon">📄</div>
              <p>Manual de Usuario</p>
            </a>

            {/* DOCUMENTO 3 (Si decides activarlo después) */}
            {/* <a href={docTres} download="Reporte_Arquitectura.pdf" className="document-link">
            <div className="document-icon">
                📄
            </div>
            <p>Reporte de Arquitectura</p>
        </a> */}
          </div>{" "}
          {/* Cierre de .document-list */}
        </div>
      </div>

      {/* Sección de Copyright - Fija al fondo */}
      <div className="footer-copyright">
        <p>
          © {new Date().getFullYear()} Proyecto de Ingeniería de Software. Todos
          los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
