import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/53.png";
import imagen_dos from "../../../assets/estructura_casos_usos/53.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/53.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF53() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios generales</h1>
        <h2>Requerimiento RF-53</h2>
        <p>El sistema debe permitir generar un combo de tipos de documento.</p>
        <br></br>
        <h2>Historia de usuario 53: Generar un combo de tipos de documento</h2>
        <p>
          Como desarrollador, quiero generar un combo de tipos de documento,
          para facilitar la selección en formularios.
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
        <h2>Generar combo de tipos de documento:</h2>
        <p>Lista predefinida según regulaciones locales del país</p>
        <p>Orden alfabético por descripción para fácil selección</p>
        <p>Formato estándar: value=ID, text=Descripción completa</p>
        <p>Solo incluye tipos de documento con estado "Activo"</p>
        <p>Usado en formularios de registro de usuarios y terceros</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU053:</h2>
        <p>
          El diagrama CU053 describe el proceso de generación de un combo de
          tipos de documento en el sistema. El proceso inicia cuando se solicita
          cargar los tipos de documento disponibles, lo que activa una consulta
          al endpoint especializado de tipos de documento. El sistema consulta
          la base de datos para obtener la lista completa de tipos de documento
          configurados. Una vez obtenidos los datos, el sistema los formatea
          adecuadamente para su visualización en un control dropdown o combo
          box. Las opciones son presentadas al usuario de manera organizada,
          permitiendo la selección del tipo de documento requerido. Este proceso
          garantiza que los usuarios tengan acceso a una lista actualizada y
          estandarizada de tipos de documento para su uso en formularios y
          registros del sistema.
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
export default RF53;
