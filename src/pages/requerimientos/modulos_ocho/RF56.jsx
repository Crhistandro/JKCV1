import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/56.png";
import imagen_dos from "../../../assets/estructura_casos_usos/56.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/56.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF56() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios generales</h1>
        <h2>Requerimiento RF-56</h2>
        <p>El sistema debe permitir generar un combo de países.</p>
        <br></br>
        <h2>Historia de usuario 56: Generar un combo de países</h2>
        <p>
          Como desarrollador, quiero generar un combo de países, para facilitar
          la selección geográfica en formularios.{" "}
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
        <h2>Generar combo de países:</h2>
        <p>Lista completa de países con codificación ISO 3166</p>
        <p>Orden alfabético por nombre en español para fácil búsqueda</p>
        <p>Cada país incluye código ISO, nombre y prefijo telefónico</p>
        <p>Búsqueda en tiempo real mientras el usuario escribe</p>
        <p>Cacheado para mejor performance en cargas repetidas</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU056:</h2>
        <p>
          El diagrama CU056 describe el proceso de generación de un combo de
          países en el sistema. El desarrollador solicita la lista de países
          disponibles, lo que activa una consulta al endpoint especializado de
          países en el sistema de servicios generales. El sistema consulta la
          base de datos para obtener el catálogo completo de países
          configurados. Una vez obtenidos los datos, el sistema los ordena y
          formatea adecuadamente para su presentación en un control dropdown. El
          combo es poblado con todos los países disponibles, organizados de
          manera que faciliten la búsqueda y selección. Finalmente, el usuario
          puede seleccionar el país de origen correspondiente de la lista
          desplegable, garantizando el uso de datos estandarizados y
          actualizados para información geográfica en el sistema.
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
export default RF56;
