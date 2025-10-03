import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/32.png";
import imagen_dos from "../../../assets/estructura_casos_usos/32.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/32.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF32() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de módulos</h1>
        <h2>Requerimiento RF-32</h2>
        <p>El sistema debe permitir obtener un módulo por ID.</p>
        <br></br>
        <h2>Historia de usuario 32: Obtener un módulo por ID</h2>
        <p>
          Como administrador, quiero obtener un módulo por ID, para consultar
          información específica de una sección del sistema.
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
        <h2>Obtener módulo por ID:</h2>
        <p>Retorna error 404 estándar si el ID del módulo no existe</p>
        <p>Incluye lista completa de submódulos asociados al módulo</p>
        <p>Información completa con todos los campos del módulo</p>
        <p>Permisos relacionados y configuración de visualización</p>
        <p>Usado para edición y visualización detallada del módulo</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU032:</h2>
        <p>
          El diagrama CU032 describe el proceso de consulta de un módulo
          específico por su ID en el sistema. El administrador solicita la
          consulta de un módulo en particular, proporcionando el ID del módulo a
          consultar. El sistema recibe esta solicitud y valida que el ID sea
          válido antes de proceder con la búsqueda en la base de datos. Una vez
          validado el ID, el sistema ejecuta la consulta en la base de datos
          utilizando el identificador específico proporcionado. Al encontrar el
          módulo correspondiente, el sistema retorna los datos completos del
          módulo solicitado al administrador, entregando toda la información
          asociada para su visualización y gestión dentro del sistema.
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
export default RF32;
