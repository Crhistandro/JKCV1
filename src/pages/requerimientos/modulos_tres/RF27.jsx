import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/27.png";
import imagen_dos from "../../../assets/estructura_casos_usos/27.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/27.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF27() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-27</h2>
        <p>El sistema debe permitir consultar permisos por rol.</p>
        <br></br>
        <h2>Historia de usuario 27: Consultar permisos por rol</h2>
        <p>
          Como administrador, quiero consultar permisos por rol, para verificar
          qué accesos tiene cada nivel de usuario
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
        <h2>Consultar permisos por rol:</h2>
        <p>Lista todos los permisos asignados al rol especificado</p>
        <p>Formato jerárquico agrupado por módulo del sistema</p>
        <p>Incluye permisos directos y permisos heredados de roles padres</p>
        <p>Cada permiso muestra nombre, descripción y estado</p>
        <p>Usado para edición de roles y verificación de acceso</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU027:</h2>
        <p>
          El diagrama CU027 corresponde al caso de uso Consultar permisos por
          rol. El proceso inicia cuando el Administrador selecciona un rol
          específico dentro del sistema. A partir de esta acción, el sistema de
          permisos recibe la solicitud y procede a consultar en la base de datos
          los permisos asociados al rol seleccionado. Una vez obtenida la
          información, el sistema organiza y estructura los permisos y acciones
          de manera clara y comprensible. Posteriormente, devuelve al
          administrador la lista con todos los permisos vinculados al rol,
          permitiéndole conocer de forma precisa qué acciones puede ejecutar
          dicho rol dentro del sistema. Este caso de uso garantiza una gestión
          transparente de los permisos, facilitando la validación y control de
          accesos en función de los roles configurados.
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
export default RF27;
