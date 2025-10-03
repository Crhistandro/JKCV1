import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/34.png";
import imagen_dos from "../../../assets/estructura_casos_usos/34.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/34.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF34() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de módulos</h1>
        <h2>Requerimiento RF-34</h2>
        <p> El sistema debe permitir actualizar un módulo.</p>
        <br></br>
        <h2>Historia de usuario 34: Actualizar un módulo</h2>
        <p>
          Como administrador, quiero actualizar un módulo, para modificar la
          configuración de las secciones del sistema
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
        <h2>Actualizar módulo:</h2>
        <p>Nombre del módulo no puede ser modificado una vez creado</p>
        <p>Campos actualizables: ícono, orden, estado, descripción</p>
        <p>Valida datos antes de guardar para mantener integridad</p>
        <p>Actualiza caché de menús si hay cambios en visualización</p>
        <p>Notifica a sistemas dependientes de cambios en módulos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU034:</h2>
        <p>
          El diagrama CU034 describe el proceso de actualización de un módulo
          existente en el sistema. El administrador accede al listado de módulos
          y selecciona el módulo específico que desea editar. El sistema carga
          automáticamente los datos actuales del módulo en el formulario de
          edición, permitiendo al administrador modificar la información según
          sea necesario. Una vez realizados los cambios, el administrador envía
          el formulario actualizado y el sistema valida que las modificaciones
          cumplan con los requisitos establecidos. Tras la validación exitosa,
          el sistema procede a actualizar el módulo en la base de datos con la
          nueva información, garantizando que los cambios queden registrados
          correctamente y estén disponibles inmediatamente en el sistema.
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
export default RF34;
