import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/47.png";
import imagen_dos from "../../../assets/estructura_casos_usos/47.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/47.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF47() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de categorías</h1>
        <h2>Requerimiento RF-47</h2>
        <p>El sistema debe permitir listar todas las categorías.</p>
        <br></br>
        <h2>Historia de usuario 47: Listar todas las categorías</h2>
        <p>
          Como usuario del sistema, quiero listar todas las categorías, para
          visualizar las clasificaciones de productos disponibles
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
        <h2> Listar todas las categorías:</h2>
        <p>Retorna estructura jerárquica completa de categorías</p>
        <p>Cada categoría incluye cantidad de productos activos asociados</p>
        <p>Filtros por categoría padre para navegación por niveles</p>
        <p>Nivel en jerarquía incluido para cada categoría</p>
        <p>Ordenamiento por nombre dentro de cada nivel</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU047:</h2>
        <p>
          El diagrama CU047 describe el proceso de listado de todas las
          categorías de productos en el sistema. El usuario accede al módulo de
          gestión de categorías, lo que activa la carga automática de todas las
          categorías desde la base de datos. El sistema muestra las categorías
          en una tabla estructurada que incluye información esencial como ID,
          nombre y descripción de cada categoría. El sistema proporciona
          funcionalidades de búsqueda y filtrado que permiten al usuario
          localizar categorías específicas según criterios particulares. Además,
          mantiene los datos actualizados en tiempo real, garantizando que
          cualquier cambio en las categorías se refleje inmediatamente en la
          interfaz, asegurando la consistencia de la información mostrada para
          una gestión eficiente de la clasificación de productos.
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
export default RF47;
