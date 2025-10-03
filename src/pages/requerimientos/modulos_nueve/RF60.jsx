import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/60.png";
import imagen_dos from "../../../assets/estructura_casos_usos/60.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/60.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF60() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios de email</h1>
        <h2>Requerimiento RF-60</h2>
        <p>El sistema debe permitir la configuración SMTP.</p>
        <br></br>
        <h2>Historia de usuario 60: Configuración SMTP</h2>
        <p>
          Como administrador, quiero configurar SMTP, para establecer los
          parámetros de envío de correos electrónicos.{" "}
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
        <h2>Configuración SMTP:</h2>
        <p>Parámetros configurables: host, puerto, SSL/TLS, credenciales</p>
        <p>Validación de conexión al servidor SMTP durante configuración</p>
        <p>Credenciales almacenadas encriptadas en base de datos</p>
        <p>Soporte para SSL/TLS y autenticación segura</p>
        <p>Múltiples configuraciones para ambientes (desarrollo, producción)</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU060:</h2>
        <p>
          El diagrama CU060 describe el proceso de configuración SMTP para el
          servicio de email del sistema. El administrador accede al módulo de
          configuración de email e ingresa los parámetros SMTP requeridos,
          incluyendo servidor, puerto, usuario y contraseña. Posteriormente,
          configura las opciones de seguridad como SSL/TLS para garantizar la
          protección de las comunicaciones. El sistema valida la configuración
          ingresada para asegurar que todos los parámetros sean correctos y
          prueba la conectividad con el servidor SMTP especificado. Una vez
          superadas las validaciones, el sistema guarda la configuración de
          manera permanente y confirma que el proceso ha sido exitoso, dejando
          el servicio de email listo para su uso en el envío de correos
          electrónicos.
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
export default RF60;
