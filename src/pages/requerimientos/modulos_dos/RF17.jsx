import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/17.png";
import imagen_dos from "../../../assets/estructura_casos_usos/17.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/17.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF17() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-17</h2>
        <p>
          El sistema debe permitir consultar usuarios con respuesta
          estructurada.
        </p>
        <br></br>
        <h2>
          Historia de usuario 17: Consultar usuarios con respuesta estructurada
        </h2>
        <p>
          Como administrador, quiero consultar usuarios con respuesta
          estructurada, para obtener información organizada del personal.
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
        <h2>Consultar usuarios con respuesta estructurada:</h2>
        <p>
          Formato JSON estandarizado con propiedades: success, data, pagination
        </p>
        <p>
          Metadata de paginación incluye total, página actual, total páginas
        </p>
        <p>
          Datos principales en propiedad "data" como array de objetos usuario
        </p>
        <p>Códigos HTTP consistentes: 200 éxito, 400 error, 500 server error</p>
        <p>Estructura mantiene consistencia en toda la API</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU017:</h2>
        <p>
          El diagrama CU017 describe el proceso de consulta de usuarios con
          respuesta estructurada en el sistema. El sistema recibe una solicitud
          de consulta y procesa los parámetros específicos, aplicando los
          filtros y criterios de ordenamiento solicitados. Posteriormente,
          ejecuta la consulta en la base de datos de usuarios utilizando estos
          parámetros para obtener los resultados correspondientes. El
          formateador de respuesta estructura la información obtenida según
          modelos predefinidos e incluye metadatos relevantes como totales de
          registros y información de paginación. Finalmente, el sistema retorna
          una respuesta estructurada completa que contiene tanto los datos de
          los usuarios solicitados como los metadatos asociados, facilitando el
          consumo y procesamiento de la información por parte de las
          aplicaciones cliente.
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
export default RF17;
