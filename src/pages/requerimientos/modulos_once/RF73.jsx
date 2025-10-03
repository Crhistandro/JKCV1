import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/73.png";
import imagen_dos from "../../../assets/estructura_casos_usos/73.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/73.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF73() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-73</h2>
        <p>
          El sistema debe permitir respuestas estructuradas en la API de
          usuarios.
        </p>
        <br></br>
        <h2>
          Historia de usuario 73: Respuestas estructuradas en la API de usuarios
        </h2>
        <p>
          Como administrador, quiero que la API de usuarios me entregue
          respuestas estructuradas, para recibir información organizada y
          estandarizada que facilite la interpretación y el consumo de datos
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
        <h2> Respuestas estructuradas en la API de usuarios:</h2>
        <p>Formato JSON consistente para todas las respuestas API</p>
        <p>Metadata de paginación incluida en respuestas de listas</p>
        <p>Manejo de errores estandarizado con códigos y mensajes</p>
        <p>Propiedades: success (bool), message (string), data (object)</p>
        <p>Compatible con estándares RESTful API</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU073:</h2>
        <p>
          El diagrama CU073 describe el proceso de generación de respuestas
          estructuradas en la API de usuarios. El administrador realiza una
          solicitud a un endpoint específico de usuarios, la cual es recibida y
          procesada por el sistema. El sistema de usuarios estructura la
          respuesta en un formato estandarizado que incluye metadata consistente
          y datos organizados. La respuesta estructurada es enviada al cliente
          solicitante, manteniendo un formato uniforme en todas las
          comunicaciones de la API. Este proceso garantiza que todas las
          respuestas de la API de usuarios sigan el mismo patrón, facilitando el
          consumo de los servicios por parte de las aplicaciones cliente y
          mejorando la consistencia y mantenibilidad del sistema.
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
export default RF73;
