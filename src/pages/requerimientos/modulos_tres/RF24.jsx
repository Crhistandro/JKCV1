import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/24.png";
import imagen_dos from "../../../assets/estructura_casos_usos/24.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/24.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF24() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-24</h2>
        <p>El sistema debe permitir eliminar un rol por ID.</p>
        <br></br>
        <h2>Historia de usuario 24: Eliminar un rol por ID</h2>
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
        <h2>Eliminar rol por ID:</h2>
        <p>Impide eliminación de roles que tengan usuarios asignados</p>
        <p>Aplica eliminación lógica cambiando estado a "Eliminado"</p>
        <p>Registra en auditoría usuario y fecha de eliminación</p>
        <p>Ofrece opción de reasignar usuarios a otro rol antes de eliminar</p>
        <p>Roles del sistema (Admin, User) no pueden ser eliminados</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU024:</h2>
        <p>
          El diagrama CU024 describe el proceso de eliminación de un rol en el
          sistema de seguridad utilizando su identificador (ID). El flujo
          comienza cuando el administrador accede al listado de roles y
          selecciona el rol que desea eliminar. El sistema de roles solicita la
          confirmación de la acción, tras lo cual el administrador confirma la
          eliminación del rol. Posteriormente, el sistema valida que no existan
          dependencias asociadas a dicho rol (como usuarios o permisos
          asignados). Si la validación es exitosa, el rol es eliminado de la
          base de datos y el sistema actualiza la lista de roles, mostrando al
          administrador la nueva configuración del sistema sin el rol eliminado.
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
export default RF24;
