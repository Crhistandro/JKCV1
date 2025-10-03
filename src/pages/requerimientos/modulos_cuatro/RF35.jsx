import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/35.png";
import imagen_dos from "../../../assets/estructura_casos_usos/35.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/35.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF35() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de módulos</h1>
        <h2>Requerimiento RF-35</h2>
        <p> El sistema debe permitir actualizar un módulo.</p>
        <br></br>
        <h2>Historia de usuario 35: Eliminar un módulo</h2>
        <p>
          Como administrador, quiero eliminar un módulo, para remover secciones
          obsoletas del sistema.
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
        <h2>Eliminar módulo:</h2>
        <p>Solo permite eliminación si el módulo no tiene submódulos activos</p>
        <p>Aplica eliminación lógica cambiando estado a "Inactivo"</p>
        <p>Actualización en cascada afecta relaciones con permisos</p>
        <p>Notifica a sistema de menús para actualizar navegación</p>
        <p>Mantiene datos históricos para auditoría</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU035:</h2>
        <p>
          El diagrama CU035 describe el proceso de eliminación de un módulo del
          sistema. El administrador accede al listado de módulos y selecciona el
          módulo específico que desea eliminar. El sistema solicita una
          confirmación de eliminación para prevenir acciones accidentales, y una
          vez que el administrador confirma la operación, procede a eliminar el
          módulo de la base de datos. Posteriormente, el sistema actualiza la
          estructura de navegación para reflejar los cambios, eliminando el
          módulo de la interfaz y asegurando que ya no esté disponible para los
          usuarios. Este proceso garantiza que las eliminaciones de módulos se
          realicen de manera controlada y segura, manteniendo la integridad del
          sistema.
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
export default RF35;
