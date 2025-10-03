import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/59.png";
import imagen_dos from "../../../assets/estructura_casos_usos/59.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/59.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF59() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios de email </h1>
        <h2>Requerimiento RF-59</h2>
        <p>El sistema debe permitir el envío de emails en formato HTML.</p>
        <br></br>
        <h2>Historia de usuario 59: Envío de emails en formato HTML</h2>
        <p>
          Como sistema, quiero enviar emails en formato HTML, para comunicar
          información de manera visual y estructurada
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
        <h2>Envío de emails en formato HTML:</h2>
        <p>Soporte completo para templates HTML con CSS embebido</p>
        <p>Inserción de variables dinámicas usando sintaxis variable</p>
        <p>Codificación UTF-8 para soporte de caracteres internacionales</p>
        <p>Versión texto plano generada automáticamente como fallback</p>
        <p>Imágenes embebidas y adjuntos opcionales</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU059:</h2>
        <p>
          El diagrama CU059 describe el proceso completo de envío de emails en
          formato HTML por parte del sistema. El proceso inicia con la
          generación del contenido HTML del email, que incluye el diseño y
          estructura del mensaje a enviar. Posteriormente, el sistema prepara
          los destinatarios y define el asunto del correo electrónico,
          configurando todos los parámetros necesarios para el envío. El sistema
          configura los parámetros SMTP del servidor de correo y procede a
          enviar el email a través del servidor SMTP configurado. Una vez
          completado el envío, el sistema recibe la confirmación del servidor y
          registra el resultado de la operación para mantener un historial.
          Finalmente, se notifica el estado del envío al usuario, informando si
          el proceso fue exitoso o si ocurrió algún error durante la transmisión
          del correo electrónico.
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
export default RF59;
