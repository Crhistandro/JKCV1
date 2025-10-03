import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/55.png";
import imagen_dos from "../../../assets/estructura_casos_usos/55.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/55.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF55() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios generales</h1>
        <h2>Requerimiento RF-55</h2>
        <p>El sistema debe permitir generar un combo de tipos de persona.</p>
        <br></br>
        <h2>Historia de usuario 55: Generar un combo de tipos de persona</h2>
        <p>
          Como desarrollador, quiero generar un combo de tipos de persona, para
          facilitar la clasificación de individuos.{" "}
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
        <h2>Generar combo de tipos de persona:</h2>
        <p>Lista básica: Persona Natural, Persona Jurídica</p>
        <p>Orden específico según requerimientos del negocio</p>
        <p>Formato value=ID, text=Nombre completo del tipo</p>
        <p>Valores válidos según regulaciones comerciales</p>
        <p>Usado en formularios de creación de terceros</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU055:</h2>
        <p>
          El diagrama CU055 describe el proceso de generación de un combo de
          tipos de persona en el sistema. El desarrollador solicita los tipos de
          persona disponibles, lo que activa una consulta al endpoint
          especializado de tipos de persona en el sistema de servicios
          generales. El sistema consulta la base de datos para obtener las
          opciones de clasificación configuradas. Una vez obtenidos los datos,
          el sistema los formatea adecuadamente para su visualización en un
          control dropdown. Las opciones disponibles son presentadas de manera
          organizada, permitiendo al usuario final seleccionar el tipo de
          persona correspondiente según sus necesidades. Este proceso asegura la
          utilización de categorías estandarizadas para la clasificación de
          personas en los formularios y registros del sistema.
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
export default RF55;
