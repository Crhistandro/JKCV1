import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/39.png";
import imagen_dos from "../../../assets/estructura_casos_usos/39.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/39.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF39() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de submódulos</h1>
        <h2>Requerimiento RF-39</h2>
        <p>El sistema debe permitir actualizar un submódulo.</p>
        <br></br>
        <h2>Historia de usuario 39: Actualizar un submódulos</h2>
        <p>
          Como administrador, quiero actualizar un submódulo, para modificar la
          configuración de funcionalidades específicas.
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
        <h2>Actualizar submódulo:</h2>
        <p>No permite cambiar el módulo padre una vez creado</p>
        <p>Campos actualizables: nombre, ruta, orden, estado</p>
        <p>Valida unicidad del nombre dentro del mismo módulo padre</p>
        <p>Actualiza menús dinámicos y controles de acceso</p>
        <p>Aplica cambios inmediatamente en la interfaz de usuario</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU039:</h2>
        <p>
          El diagrama CU039 describe el proceso de actualización de un submódulo
          existente en el sistema. El administrador accede al listado de
          submódulos y selecciona el submódulo específico que desea editar. El
          sistema carga automáticamente los datos actuales del submódulo en el
          formulario de edición, permitiendo al administrador modificar la
          información según sea necesario. Una vez realizados los cambios, el
          administrador envía el formulario actualizado y el sistema valida que
          las modificaciones cumplan con los requisitos establecidos, incluyendo
          la verificación de la unicidad de la ruta dentro del mismo módulo
          padre. Tras la validación exitosa, el sistema procede a actualizar el
          submódulo en la base de datos con la nueva información, garantizando
          que los cambios queden registrados correctamente y estén disponibles
          inmediatamente en el sistema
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
export default RF39;
