import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/63.png";
import imagen_dos from "../../../assets/estructura_casos_usos/63.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/63.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF63() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de Terceros</h1>
        <h2>Requerimiento RF-63</h2>
        <p>El sistema debe permitir obtener un tercero por ID.</p>
        <br></br>
        <h2>Historia de usuario 63: Obtener un tercero por ID</h2>
        <p>
          Como usuario del sistema, quiero obtener un tercero por ID, para
          consultar información específica de una entidad externa.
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
        <h2>Obtener tercero por ID:</h2>
        <p>Retorna error 404 si el ID de tercero no existe</p>
        <p>Información completa con todos los campos del tercero</p>
        <p>Historial de transacciones relacionadas (compras, ventas)</p>
        <p>Contactos asociados y direcciones registradas</p>
        <p>Documentos y archivos adjuntos del tercero</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU063:</h2>
        <p>
          El diagrama CU063 describe el proceso de consulta de un tercero
          específico por su ID en el sistema. El administrador accede al módulo
          de gestión de terceros e ingresa o selecciona el ID del tercero que
          desea consultar. El sistema valida que el ID proporcionado sea válido
          antes de proceder con la búsqueda en la base de datos. Una vez
          validado el ID, el sistema consulta la información completa del
          tercero en la base de datos utilizando el identificador especificado.
          Los datos recuperados son retornados al módulo de gestión de terceros,
          donde finalmente se muestra la información completa del tercero al
          administrador, permitiendo su visualización detallada y gestión dentro
          del sistema.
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
export default RF63;
