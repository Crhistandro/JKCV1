import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/33.png";
import imagen_dos from "../../../assets/estructura_casos_usos/33.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/33.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF33() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de módulos</h1>
        <h2>Requerimiento RF-</h2>
        <p>El sistema debe permitir listar todos los módulos.</p>
        <br></br>
        <h2>Historia de usuario 33: Listar todos los módulos</h2>
        <p>
          Como administrador, quiero listar todos los módulos, para visualizar
          la estructura organizacional del sistema.{" "}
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
        <h2>Listar todos los módulos:</h2>
        <p>Retorna solo módulos con estado "Activo"</p>
        <p>Ordenados por posición ascendente para visualización</p>
        <p>Cada módulo incluye cantidad de submódulos activos</p>
        <p>Información de visualización: ícono, color, orden</p>
        <p>Filtrable por tipo de módulo (principal, secundario)</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU033:</h2>
        <p>
          El diagrama CU033 describe el proceso de listado de todos los módulos
          del sistema. El administrador accede al módulo de gestión de módulos,
          lo que activa la carga automática de todos los módulos desde la base
          de datos. El sistema muestra los módulos en una tabla estructurada que
          incluye información como ID, nombre e icono de cada módulo para una
          fácil identificación. El sistema proporciona opciones de edición y
          eliminación para cada módulo listado, permitiendo al administrador
          gestionar la configuración del sistema. Además, mantiene los datos
          actualizados en tiempo real, garantizando que cualquier cambio en los
          módulos se refleje inmediatamente en la interfaz, asegurando la
          consistencia de la información mostrada.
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
export default RF33;
