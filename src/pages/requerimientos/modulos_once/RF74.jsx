import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/74.png";
import imagen_dos from "../../../assets/estructura_casos_usos/74.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/74.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF74() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-74</h2>
        <p>
          El sistema debe permitir el control de autorización por endpoints.
        </p>
        <br></br>
        <h2>Historia de usuario 74: Control de autorización por endpoints</h2>
        <p>
          Como administrador del sistema, quiero que se aplique control de
          autorización en cada endpoint de la API, para garantizar que solo los
          usuarios con permisos adecuados puedan acceder a la información o
          ejecutar acciones específicas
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
        <h2>Control de autorización por endpoints:</h2>
        <p>Policies basadas en permisos específicos para cada endpoint</p>
        <p>Roles requeridos configurados mediante attributes [Authorize]</p>
        <p>Claims personalizados para lógica de autorización compleja</p>
        <p>Middleware de autorización centralizado y configurable</p>
        <p>Respuestas 401/403 estándar para accesos no autorizados</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU074:</h2>
        <p>
          El diagrama CU074 describe el proceso de control de autorización por
          endpoints en la API de usuarios. Cuando un administrador intenta
          acceder a un endpoint específico de la API, el sistema de seguridad
          identifica automáticamente el rol y los permisos asociados al usuario
          autenticado. Posteriormente, valida si el administrador tiene la
          autorización necesaria para acceder al endpoint solicitado. Si la
          validación de autorización es exitosa, el sistema permite la ejecución
          de la petición y el acceso al recurso solicitado. En caso contrario,
          si el usuario no cuenta con los permisos requeridos, el sistema
          devuelve un error HTTP 403 (Forbidden), impidiendo el acceso no
          autorizado y manteniendo la seguridad de los endpoints protegidos de
          la API.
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
export default RF74;
