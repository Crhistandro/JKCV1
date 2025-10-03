import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/38.png";
import imagen_dos from "../../../assets/estructura_casos_usos/38.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/38.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF38() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de submódulos</h1>
        <h2>Requerimiento RF-38</h2>
        <p>El sistema debe permitir listar todos los submódulos.</p>
        <br></br>
        <h2>Historia de usuario 38: Listar todos los submódulo</h2>
        <p>
          Como administrador, quiero listar todos los submódulos, para
          visualizar las funcionalidades disponibles en el sistema.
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
        <h2>Listar todos los submódulos:</h2>
        <p>Retorna todos los submódulos con estado "Activo"</p>
        <p>Filtrable por módulo padre para obtener subsets específicos</p>
        <p>Ordenados por posición dentro de cada módulo padre</p>
        <p>Información básica: nombre, ruta, módulo padre, orden</p>
        <p>Incluye estado y fecha de creación para administración</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU038:</h2>
        <p>
          El diagrama CU038 describe el proceso de listado de todos los
          submódulos del sistema. El administrador accede al módulo de gestión
          de submódulos, lo que activa la carga automática de todos los
          submódulos desde la base de datos. El sistema muestra los submódulos
          organizados y agrupados por su módulo padre correspondiente,
          presentando información clave como nombre, icono, ruta y módulo padre
          de cada submódulo. El sistema proporciona opciones de filtrado que
          permiten al administrador visualizar submódulos específicos según el
          módulo padre seleccionado. Además, mantiene los datos actualizados en
          tiempo real, garantizando que cualquier cambio en la configuración de
          submódulos se refleje inmediatamente en la interfaz, asegurando la
          consistencia de la información mostrada para una gestión eficiente.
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
export default RF38;
