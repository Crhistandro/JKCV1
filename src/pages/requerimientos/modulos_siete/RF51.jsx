import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/51.png";
import imagen_dos from "../../../assets/estructura_casos_usos/51.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/51.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF51() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de categorías</h1>
        <h2>Requerimiento RF-51</h2>
        <p>El sistema debe permitir eliminar una categoría por ID.</p>
        <br></br>
        <h2>Historia de usuario 51: Eliminar una categoría por ID</h2>
        <p>
          Como administrador, quiero eliminar una categoría por ID, para remover
          clasificaciones obsoletas de productos.{" "}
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
        <h2>Eliminar categoría por ID:</h2>
        <p>Solo permite eliminación si no tiene productos ni subcategorías</p>
        <p>Aplica eliminación lógica cambiando estado a "Inactiva"</p>
        <p>Actualización en cascada de relaciones con productos</p>
        <p>Ofrece opción de reasignar productos a otra categoría</p>
        <p>Mantiene datos históricos para reportes anteriores</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU051:</h2>
        <p>
          El diagrama CU051 describe el proceso de eliminación de una categoría
          por ID en el sistema. El administrador accede al listado de categorías
          y selecciona la categoría específica que desea eliminar. El sistema
          solicita una confirmación de eliminación para prevenir acciones
          accidentales y garantizar que la operación sea intencional. Una vez
          confirmada la eliminación, el sistema procede a eliminar la categoría
          de la base de datos. Posteriormente, actualiza automáticamente la
          lista de categorías para reflejar el cambio, eliminando la categoría
          de la visualización y asegurando que la información mostrada esté
          siempre actualizada y consistente con la estructura de clasificación
          de productos en el sistema.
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
export default RF51;
