import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/9.png";
import imagen_dos from "../../../assets/estructura_casos_usos/9.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/9.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFNueve() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-9</h2>
        <p>El sistema debe permitir la gestión de la ubicación de productos.</p>
        <br></br>
        <h2>Historia de usuario 9: Gestión de la ubicación de productos</h2>
        <p>
          Como usuario del sistema, quiero gestionar la ubicación de productos,
          para saber dónde se encuentran físicamente almacenados.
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
        <h2>Gestión de ubicación de productos</h2>
        <p>Asignación obligatoria de bodega entre las disponibles y activas</p>
        <p>
          Ubicación física detallada con pasillo, estante y nivel opcionales
        </p>
        <p>
          Un producto tiene una ubicación principal pero puede tener secundarias
        </p>
        <p>Valida que ubicación exista en la bodega seleccionada</p>
        <p>Permite cambios de ubicación con registro de movimiento</p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU009:</h2>
        <p>
          El diagrama CU009 describe el proceso de gestión de ubicaciones de
          productos dentro del sistema de inventario. El usuario ingresa la
          ubicación física del producto en el formulario correspondiente, y el
          sistema valida que este campo sea obligatorio, mostrando un mensaje de
          error si falta esta información. Una vez validada, la ubicación se
          almacena en la base de datos asociada al producto. El sistema también
          permite filtrar los productos por ubicación específica en la tabla de
          listado, facilitando la búsqueda y localización de items en el
          inventario. Adicionalmente, la ubicación de cada producto se muestra
          visiblemente en la tabla, proporcionando una referencia rápida para
          los usuarios y mejorando la eficiencia en la gestión del almacén y el
          control de existencias.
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
export default RFNueve;
