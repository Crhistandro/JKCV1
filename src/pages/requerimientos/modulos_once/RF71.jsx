import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/71.png";
import imagen_dos from "../../../assets/estructura_casos_usos/71.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/71.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF71() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-71</h2>
        <p>El sistema debe permitir el manejo globalizado de excepciones.</p>
        <br></br>
        <h2>Historia de usuario 71: Manejo globalizado de excepciones</h2>
        <p>
          Como desarrollador, quiero manejar excepciones de forma globalizada,
          para proporcionar respuestas consistentes ante errores.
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
        <h2> Manejo globalizado de excepciones:</h2>
        <p>
          Middleware centralizado captura todas las excepciones no manejadas
        </p>
        <p>Logging consistente usando ILogger con categorías específicas</p>
        <p>Respuestas de error amigables sin detalles técnicos para usuarios</p>
        <p>Códigos HTTP apropiados según tipo de error (400, 404, 500)</p>
        <p>Formato estandarizado para respuestas de error</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU071:</h2>
        <p>
          El diagrama CU071 describe el proceso de manejo globalizado de
          excepciones en el sistema. Cuando se detecta una excepción no
          controlada, el sistema la intercepta con el manejador global de
          excepciones. Inmediatamente se clasifica el tipo de error ocurrido
          para determinar la naturaleza del problema y se registra
          detalladamente en los logs del sistema para mantener trazabilidad.
          Posteriormente, el sistema genera una respuesta estructurada y
          apropiada para el cliente, evitando exponer información sensible
          mientras proporciona mensajes claros sobre el error. Finalmente, se
          retorna esta respuesta al usuario, garantizando que todas las
          excepciones sean manejadas de manera consistente y profesional
          throughout toda la aplicación, mejorando la experiencia del usuario y
          facilitando el diagnóstico de problemas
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
export default RF71;
