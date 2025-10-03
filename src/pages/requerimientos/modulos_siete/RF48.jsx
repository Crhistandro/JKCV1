import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/48.png";
import imagen_dos from "../../../assets/estructura_casos_usos/48.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/48.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF48() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de categorías</h1>
        <h2>Requerimiento RF-48</h2>
        <p> El sistema debe permitir obtener una categoría por ID.</p>
        <br></br>
        <h2>Historia de usuario 48: Obtener una categoría por ID</h2>
        <p>
          Como usuario del sistema, quiero obtener una categoría por ID, para
          consultar información específica de una clasificación.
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
        <h2>Obtener categoría por ID:</h2>
        <p>Retorna error 404 si el ID de categoría no existe</p>
        <p>Información completa con todos los campos de la categoría</p>
        <p>Lista de productos asociados con información básica</p>
        <p>Estructura completa de padres e hijos de la categoría</p>
        <p>Métricas de uso y productos más populares</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU048:</h2>
        <p>
          El diagrama CU048 describe el proceso de consulta de una categoría
          específica por su ID en el sistema. El usuario del sistema solicita la
          consulta de una categoría en particular, proporcionando el ID de la
          categoría a consultar. El sistema recibe esta solicitud y valida que
          el ID sea válido antes de proceder con la búsqueda en la base de
          datos. Una vez validado el ID, el sistema ejecuta la consulta en la
          base de datos utilizando el identificador específico proporcionado. Al
          encontrar la categoría correspondiente, el sistema retorna los datos
          completos de la categoría solicitada al usuario, entregando toda la
          información asociada para su visualización y gestión dentro del
          sistema de categorías de productos.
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
export default RF48;
