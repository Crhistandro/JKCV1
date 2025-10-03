import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/42.png";
import imagen_dos from "../../../assets/estructura_casos_usos/42.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/42.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF42() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-42</h2>
        <p> El sistema debe permitir buscar una bodega por ID.</p>
        <br></br>
        <h2>Historia de usuario 42: Buscar una bodega por ID</h2>
        <p>
          Como usuario del sistema, quiero buscar una bodega por ID, para
          consultar información específica de un almacén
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
        <h2>Buscar bodega por ID:</h2>
        <p>Retorna error 404 si el ID de bodega no existe</p>
        <p>Información completa con todos los campos de la bodega</p>
        <p>Lista de productos almacenados con cantidades actuales</p>
        <p>Historial de movimientos recientes (últimos 30 días)</p>
        <p>Capacidad y métricas de utilización del espacio</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU042:</h2>
        <p>
          El diagrama CU042 describe el proceso de búsqueda de una bodega
          específica por su ID en el sistema. El usuario del sistema solicita la
          consulta de una bodega en particular, proporcionando el ID específico
          de la bodega a consultar. El sistema recibe esta solicitud y valida
          que el ID sea válido antes de proceder con la búsqueda en la base de
          datos. Una vez validado el ID, el sistema ejecuta la función
          obtenerBodegaPorId() para consultar la base de datos utilizando el
          identificador específico proporcionado. Al encontrar la bodega
          correspondiente, el sistema retorna los datos completos de la bodega
          solicitada al usuario, entregando toda la información asociada para su
          visualización y gestión dentro del sistema de bodegas.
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
export default RF42;
