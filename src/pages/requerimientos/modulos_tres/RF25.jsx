import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/25.png";
import imagen_dos from "../../../assets/estructura_casos_usos/25.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/25.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF25() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-25</h2>
        <p>El sistema debe permitir listar todos los roles.</p>
        <br></br>
        <h2>Historia de usuario 25: Listar todos los roles</h2>
        <p>
          Como administrador, quiero listar todos los roles, para visualizar los
          diferentes niveles de acceso disponibles.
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
        <h2>Listar todos los roles:</h2>
        <p>Retorna lista completa de roles con estado "Activo"</p>
        <p>Incluye cantidad de usuarios asignados a cada rol</p>
        <p>Solo visible para usuarios con permiso "ver_roles"</p>
        <p>Información de permisos incluida para cada rol</p>
        <p>Ordenamiento alfabético por nombre de rol</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU025:</h2>
        <p>
          El diagrama CU025 describe el proceso de listar todos los roles
          registrados en el sistema de seguridad. El flujo comienza cuando el
          administrador accede al módulo de gestión de roles. El sistema de
          roles se conecta con la base de datos para cargar automáticamente
          todos los roles existentes y los muestra en una tabla estructurada. El
          administrador puede visualizar el ID, nombre y estado de cada rol,
          teniendo además disponibles opciones para editar o eliminar roles
          directamente desde la interfaz. Adicionalmente, el sistema mantiene
          los datos actualizados en tiempo real, asegurando que cualquier cambio
          realizado en los roles se refleje de forma inmediata en la vista del
          administrador.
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
export default RF25;
