import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/68.png";
import imagen_dos from "../../../assets/estructura_casos_usos/68.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/68.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF68() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-68</h2>
        <p>El sistema debe permitir el mapeo de entidades a esquemas</p>
        <br></br>
        <h2>Historia de usuario 68: Mapeo de entidades a esquema</h2>
        <p>
          Como desarrollador, quiero mapear entidades a esquemas, para definir
          la estructura de datos en la base de datos.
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
        <h2>Mapeo de entidades a esquemas:</h2>
        <p>Relaciones bien definidas usando Fluent API de Entity Framework</p>
        <p>Índices optimizados para consultas frecuentes y críticas</p>
        <p>Constraints de base de datos para integridad referencial</p>
        <p>Convenciones de nombrado consistentes en tablas y columnas</p>
        <p>Configuración de delete behaviors (Cascade, Restrict, SetNull)</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU068:</h2>
        <p>
          El diagrama CU068 describe el proceso de mapeo de entidades a esquemas
          de base de datos en el sistema ORM. El desarrollador define las
          configuraciones de entidad y procede a mapear las propiedades de cada
          entidad a las columnas correspondientes en la base de datos. Se
          establecen las relaciones necesarias entre las diferentes entidades
          del sistema. El proceso incluye la configuración de claves primarias y
          foráneas, así como la definición de restricciones y validaciones para
          garantizar la integridad de los datos. Posteriormente, se genera el
          esquema de base de datos basado en las configuraciones de mapeo
          establecidas. Finalmente, se verifica que el mapeo se haya realizado
          correctamente, asegurando que la estructura de la base de datos sea
          coherente con el modelo de entidades del sistema.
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
export default RF68;
