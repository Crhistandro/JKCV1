import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/31.png";
import imagen_dos from "../../../assets/estructura_casos_usos/31.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/31.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF31() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de módulos</h1>
        <h2>Requerimiento RF-31</h2>
        <p> El sistema debe permitir crear un nuevo módulo.</p>
        <br></br>
        <h2>Historia de usuario 31: Crear un nuevo módulo</h2>
        <p>
          Como administrador, quiero crear un nuevo módulo, para organizar las
          funcionalidades del sistema.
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
        <h2>Crear nuevo módulo:</h2>
        <p>Nombre del módulo debe ser único en el sistema</p>
        <p>Ícono (clase CSS) y orden de visualización requeridos</p>
        <p>Estado por defecto "Activo" permite su visualización</p>
        <p>Ruta única para navegación SPA (Single Page Application)</p>
        <p>Descripción opcional para documentación del módulo</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU031:</h2>
        <p>
          El diagrama CU031 describe el proceso de creación de un nuevo módulo
          en el sistema por parte del administrador. El administrador accede al
          módulo de gestión de módulos y completa el formulario con el nombre
          del nuevo módulo, definiendo además el icono y la descripción
          correspondientes. El sistema valida que todos los datos obligatorios
          estén completos antes de permitir el envío del formulario. Una vez
          validada la información, el administrador envía el formulario de
          creación y el sistema procede a registrar el nuevo módulo en la base
          de datos. Finalmente, el sistema actualiza la estructura de navegación
          para incluir el nuevo módulo, garantizando que esté disponible
          inmediatamente para su uso en la interfaz de la aplicación.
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
export default RF31;
