import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/15.png";
import imagen_dos from "../../../assets/estructura_casos_usos/15.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/15.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF15() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-15</h2>
        <p>El sistema debe permitir eliminar un usuario por ID.</p>
        <br></br>
        <h2>Historia de usuario 15: Eliminar un usuario por ID</h2>
        <p>
          Como administrador, quiero eliminar un usuario por ID, para revocar el
          acceso de empleados que ya no trabajan.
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
        <h2>Eliminar usuario por ID:</h2>
        <p>Aplica eliminación lógica cambiando estado a "Inactivo"</p>
        <p>Impide que usuario pueda eliminarse a sí mismo por seguridad</p>
        <p>Registra usuario administrador que ejecuta la eliminación</p>
        <p>Revoca todos los tokens JWT activos del usuario inmediatamente</p>
        <p>Mantiene datos históricos del usuario para auditoría</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU015:</h2>
        <p>
          El diagrama CU015 describe el proceso de eliminación de un usuario por
          ID en el sistema. El administrador selecciona el usuario que desea
          eliminar de la lista, tras lo cual el sistema solicita una
          confirmación de eliminación para prevenir acciones accidentales. Una
          vez que el administrador confirma la operación, el sistema procede a
          eliminar el usuario de la base de datos. Después de completar la
          eliminación, el sistema actualiza automáticamente la lista de usuarios
          para reflejar el cambio y muestra una notificación de éxito que
          confirma que el usuario ha sido eliminado correctamente. Este proceso
          garantiza que las eliminaciones sean realizadas de manera segura y
          controlada, manteniendo la integridad de los datos del sistema.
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
export default RF15;
