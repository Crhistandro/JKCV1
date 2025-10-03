import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/36.png";
import imagen_dos from "../../../assets/estructura_casos_usos/36.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/36.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF36() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de submódulos</h1>
        <h2>Requerimiento RF-36</h2>
        <p>El sistema debe permitir crear un nuevo submódulo.</p>
        <br></br>
        <h2>Historia de usuario 36: Crear un nuevo submódulo</h2>
        <p>
          Como administrador, quiero crear un nuevo submódulo, para organizar
          funcionalidades específicas dentro de cada módulo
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
        <h2>Crear nuevo submódulo:</h2>
        <p>Nombre debe ser único dentro del mismo módulo padre</p>
        <p>Módulo padre debe existir y estar activo en el sistema</p>
        <p>Ruta de navegación y orden son campos obligatorios</p>
        <p>Estado por defecto "Activo" para visualización inmediata</p>
        <p>Permisos específicos pueden ser asignados al submódulo</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU036:</h2>
        <p>
          El diagrama CU036 describe el proceso de creación de un nuevo
          submódulo en el sistema por parte del administrador. El administrador
          accede al módulo de gestión de submódulos y selecciona el módulo padre
          al cual estará asociado el nuevo submódulo. Luego completa el
          formulario con la información requerida, incluyendo nombre, icono y
          ruta del submódulo. El sistema valida que todos los datos obligatorios
          estén completos y que la ruta sea única antes de permitir el envío del
          formulario. Una vez validada la información, el administrador envía el
          formulario de creación y el sistema procede a registrar el nuevo
          submódulo en la base de datos. Finalmente, el sistema actualiza la
          estructura jerárquica de navegación para incluir el nuevo submódulo,
          garantizando que esté disponible inmediatamente en la interfaz de la
          aplicación.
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
export default RF36;
