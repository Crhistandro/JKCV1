import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/46.png";
import imagen_dos from "../../../assets/estructura_casos_usos/46.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/46.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF46() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-46</h2>
        <p>El sistema debe permitir la validación del ID de una bodega.</p>
        <br></br>
        <h2>Historia de usuario 46: Validación del ID de una bodega</h2>
        <p>
          Como sistema, quiero validar el ID de una bodega, para asegurar la
          integridad de los datos de almacenamiento.{" "}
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
        <h2>Validación del ID de bodega:</h2>
        <p>Verifica existencia del ID en la base de datos</p>
        <p>Valida que la bodega esté en estado "Activa"</p>
        <p>Retorna true/false más información básica de la bodega</p>
        <p>Usado en transacciones de inventario y movimientos</p>
        <p>Respuesta rápida para validación en tiempo real</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU046:</h2>
        <p>
          El diagrama CU046 describe el proceso de validación del ID de una
          bodega en el sistema. El sistema de validación recibe el ID de bodega
          a validar y verifica inicialmente que tenga un formato válido.
          Posteriormente, consulta la base de datos para verificar la existencia
          real de la bodega con ese identificador. El sistema valida que la
          bodega esté en estado activo y, si es necesario, verifica los permisos
          de acceso asociados. Una vez completadas todas las validaciones, el
          sistema retorna el resultado de la validación indicando si el ID es
          válido o no. Finalmente, el sistema procede con la operación
          solicitada o la rechaza según el resultado obtenido, garantizando la
          integridad y seguridad de las transacciones relacionadas con bodegas.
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
export default RF46;
