import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/23.png";
import imagen_dos from "../../../assets/estructura_casos_usos/23.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/23.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF23() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-23</h2>
        <p>El sistema debe permitir actualizar un rol por ID.</p>
        <br></br>
        <h2>Historia de usuario 23: Actualizar un rol por ID</h2>
        <p>
          Como administrador, quiero actualizar un rol por ID, para modificar
          los permisos y características de los roles existentes.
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
        <h2>Actualizar rol por ID:</h2>
        <p>Nombre del rol existente no puede ser modificado</p>
        <p>Descripción y lista de permisos pueden ser actualizados</p>
        <p>Valida que todos los permisos a asignar existan en el sistema</p>
        <p>Notifica por email a usuarios afectados por cambios en el rol</p>
        <p>Actualización aplica inmediatamente a todos los usuarios del rol</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU023:</h2>
        <p>
          El diagrama CU023 describe el proceso de actualización de un rol en el
          sistema de seguridad utilizando su identificador (ID). El flujo
          comienza cuando el administrador accede al listado de roles
          disponibles en el sistema y selecciona el rol que desea editar. El
          sistema de roles consulta la base de datos y carga la información del
          rol en el formulario de edición. A continuación, el administrador
          modifica los datos correspondientes y envía el formulario actualizado.
          El sistema valida los cambios realizados y, si son correctos, procede
          a actualizar el rol en la base de datos. Finalmente, el administrador
          recibe la confirmación de que la información del rol fue actualizada
          exitosamente.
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
export default RF23;
