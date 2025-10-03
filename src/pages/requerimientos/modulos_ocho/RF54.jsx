import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/54.png";
import imagen_dos from "../../../assets/estructura_casos_usos/54.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/54.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF54() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios generales</h1>
        <h2>Requerimiento RF-54</h2>
        <p>El sistema debe permitir generar un combo de tipos de terceros.</p>
        <br></br>
        <h2>Historia de usuario 54: Generar un combo de tipos de tercero</h2>
        <p>
          Como desarrollador, quiero generar un combo de tipos de terceros, para
          facilitar la clasificación de entidades externas.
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
        <h2>Generar combo de tipos de terceros:</h2>
        <p>Tipos predefinidos: Cliente, Proveedor, Empleado, Acreedor</p>
        <p>Orden configurado según frecuencia de uso en el sistema</p>
        <p>Formato estándar para combos: value=ID, text=Nombre</p>
        <p>Descripciones amigables para usuarios no técnicos</p>
        <p>Incluye todos los tipos disponibles en el sistema</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU054:</h2>
        <p>
          El diagrama CU054 describe el proceso de generación de un combo de
          tipos de terceros en el sistema. El proceso inicia cuando se requiere
          cargar los tipos de terceros disponibles, lo que activa una consulta
          al endpoint correspondiente en el sistema de servicios generales. El
          sistema consulta la base de datos para obtener la lista completa de
          tipos de terceros configurados. Una vez obtenidos los datos, el
          sistema los estructura adecuadamente para facilitar la selección y
          pobla el control dropdown con las opciones disponibles. Finalmente, el
          usuario puede seleccionar el tipo de tercero apropiado de la lista
          desplegable, garantizando que se utilicen categorías estandarizadas y
          válidas para la clasificación de terceros en el sistema.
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
export default RF54;
