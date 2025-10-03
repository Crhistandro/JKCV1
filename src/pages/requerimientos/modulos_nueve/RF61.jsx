import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/61.png";
import imagen_dos from "../../../assets/estructura_casos_usos/61.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/61.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF61() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios de email </h1>
        <h2>Requerimiento RF-61</h2>
        <p>El sistema debe permitir la prueba de envío de correos.</p>
        <br></br>
        <h2>Historia de usuario Prueba de envío de correos</h2>
        <p>
          Como administrador, quiero probar el envío de correos, para verificar
          que la configuración de email funciona correctamente.
        </p>
      </header>
      <article class="article">
        <h2>Diagrama Casos de Uso</h2>
        <p>
          <img src={imagen_uno} alt="imagen" />
        </p>
      </article>
      <aside class="aside izquierda">
        <h1>Criterios de Aceptación</h1>
        <h2>Prueba de envío de correos:</h2>
        <p>Envío a dirección de prueba configurada por el administrador</p>
        <p>Reporte detallado de éxito/error con mensajes del servidor</p>
        <p>Valida configuración SMTP completa antes del envío real</p>
        <p>Logs detallados del proceso de envío para diagnóstico</p>
        <p>Plantilla de prueba con variables de ejemplo</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU061:</h2>
        <p>
          El diagrama CU061 describe el proceso de prueba de envío de correos
          electrónicos en el sistema. El administrador accede al módulo de
          pruebas de email y genera un email de prueba con contenido predefinido
          para verificar el funcionamiento del servicio. El sistema utiliza la
          configuración SMTP establecida previamente para realizar el envío a
          través del servidor SMTP configurado. Durante el proceso, el sistema
          envía el email de prueba y recibe la confirmación del servidor SMTP
          sobre el estado de la operación. Finalmente, el administrador puede
          verificar la recepción del email en la cuenta de destino, confirmando
          así que el servicio de correo electrónico está configurado
          correctamente y funcionando adecuadamente en el sistema.
        </p>
      </aside>
      {/* <aside class="aside derecha">Derecha</aside> */}
      <footer class="footer">
        <h2>Estructura Caso de Uso</h2>
        <p>
          <img src={imagen_dos} alt="imagenes" />
        </p>
      </footer>
      {/* <footer class="footer">
        <h2>Estructura ER</h2>
        <p>
          <img src={imagen_cuatro} alt="imagenes" />
        </p>
      </footer> */}
      <footer class="footer">
        <h2>Diagrama de Actividades</h2>
        <p>
          <img src={imagen_tres} alt="imagenes" />
        </p>
      </footer>
      {/* <footer class="footer">
        <h2>Diagrama de Clases</h2>
        <p>
          <img src={imagen_cinco} alt="imagenes" />
        </p>
      </footer> */}
    </div>
  );
}
export default RF61;
