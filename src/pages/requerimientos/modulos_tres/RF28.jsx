import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/28.png";
import imagen_dos from "../../../assets/estructura_casos_usos/28.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/28.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF28() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-28</h2>
        <p>El sistema debe permitir asignar permisos a roles</p>
        <br></br>
        <h2>Historia de usuario 28: Asignar permisos a roles</h2>
        <p>
          Como administrador, quiero asignar permisos a roles, para configurar
          los accesos específicos de cada nivel.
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
        <h2>Asignar permisos a roles:</h2>
        <p>Permisos deben existir en el catálogo de permisos del sistema</p>
        <p>Permite asignación masiva de múltiples permisos en una operación</p>
        <p>Actualización es inmediata y afecta a todos los usuarios del rol</p>
        <p>Valida conflictos entre permisos antes de aplicar cambios</p>
        <p>Registra histórico de cambios en asignación de permisos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU028:</h2>
        <p>
          El diagrama CU028 representa el caso de uso Asignar permisos a roles.
          El proceso comienza cuando el Administrador accede al módulo de
          asignación de permisos y selecciona el rol que desea configurar.
          Posteriormente, el sistema consulta la base de datos para mostrar los
          permisos disponibles por cada módulo. Una vez presentada esta
          información, el administrador procede a seleccionar los permisos que
          se asignarán al rol. El sistema de permisos valida la configuración
          seleccionada y solicita la confirmación de la asignación por parte del
          administrador. Finalmente, tras la confirmación, el sistema guarda los
          permisos asignados en la base de datos, garantizando que el rol cuente
          con los privilegios definidos para su correcto funcionamiento dentro
          del sistema.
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
export default RF28;
