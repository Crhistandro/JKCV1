import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/70.png";
import imagen_dos from "../../../assets/estructura_casos_usos/70.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/70.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF70() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-70</h2>
        <p>
          El sistema debe permitir definir relaciones entre módulos y
          submódulos.
        </p>
        <br></br>
        <h2>
          Historia de usuario 70: Definir relaciones entre módulos y submódulos
        </h2>
        <p>
          Como desarrollador, quiero definir relaciones entre módulos y
          submódulos, para establecer la estructura jerárquica del sistema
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
        <h2> Definir relaciones entre módulos y submódulos:</h2>
        <p>Relación uno-a-muchos: un módulo tiene muchos submódulos</p>
        <p>Delete restrict previene eliminación accidental de módulos</p>
        <p>Consultas optimizadas con eager loading para performance</p>
        <p>Integridad referencial mantenida por la base de datos</p>
        <p>Navegación bidireccional entre módulos y submódulos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU070:</h2>
        <p>
          El diagrama CU070 describe el proceso de definición de relaciones
          entre módulos y submódulos en el sistema. El desarrollador define
          inicialmente la estructura jerárquica de módulos, estableciendo las
          relaciones padre-hijo entre módulos principales y sus submódulos
          correspondientes. Se configuran las claves foráneas necesarias para
          mantener la integridad referencial en la base de datos. Se implementa
          la lógica de filtrado por módulo para permitir consultas eficientes y
          se actualizan las consultas de navegación para reflejar las nuevas
          relaciones establecidas. Finalmente, se verifica que las relaciones se
          hayan establecido correctamente y se valida la integridad referencial
          del sistema, asegurando que la estructura jerárquica de módulos y
          submódulos funcione de manera coherente y eficiente.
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
export default RF70;
