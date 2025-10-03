import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/2.png";
import imagen_dos from "../../../assets/estructura_casos_usos/2.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/2.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFDos() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-2</h2>
        <p>El sistema debe permitir listar todos los productos.</p>
        <br></br>
        <h2>Historia de usuario 2: Listar todos los productos</h2>
        <p>
          Como usuario del sistema, quiero listar todos los productos, para
          visualizar el inventario completo disponible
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
        <h2>Listar todos los productos</h2>
        <p>Lista paginada muestra 20 productos por página con navegación</p>
        <p>
          Filtros activos por categoría, estado activo/inactivo y rango de
          precios
        </p>
        <p>
          Ordenamiento configurable por nombre, precio ascendente/descendente o
          fecha
        </p>
        <p>
          Cada item muestra información básica: ID, nombre, precio, stock actual
        </p>
        <p>Metadata incluye total de productos, páginas y página actual</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU002:</h2>
        <p>
          El diagrama CU002 describe el proceso de listar productos registrados
          en el sistema de inventario. El usuario accede al módulo de gestión de
          productos y el sistema carga todos los productos disponibles,
          mostrándolos en una tabla con paginación para facilitar la
          visualización. El usuario puede aplicar diversos filtros de búsqueda
          para refinar los resultados según criterios específicos, así como
          ordenar los productos por diferentes columnas para una mejor
          organización de la información. A medida que el usuario aplica filtros
          y órdenes, el sistema actualiza dinámicamente la vista para reflejar
          los cambios, garantizando que la información mostrada sea siempre
          precisa y actualizada. Este flujo permite una gestión eficiente del
          inventario, facilitando la localización y análisis de productos
          mediante herramientas de filtrado y ordenamiento flexibles.
        </p>
      </aside>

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
      {/*<footer class="footer">
        <h2>Diagrama de Clases</h2>
        <p>
          <img src={imagen_cinco} alt="imagenes" />
        </p>
      </footer> */}
    </div>
  );
}
export default RFDos;
