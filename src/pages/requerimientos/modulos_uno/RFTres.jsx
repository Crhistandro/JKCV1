import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/3.png";
import imagen_dos from "../../../assets/estructura_casos_usos/3.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/3.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFTres() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-3</h2>
        <p> El sistema debe permitir obtener un producto por ID.</p>
        <br></br>
        <h2>Historia de usuario 3: Obtener un producto por ID</h2>
        <p>
          Como usuario del sistema, quiero obtener un producto por ID, para
          consultar información específica de un artículo.{" "}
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
        <h2>Obtener producto por ID</h2>
        <p>Retorna error 404 con mensaje claro si el ID no existe en sistema</p>
        <p>Información completa incluye datos de categoría y bodega asignada</p>
        <p>
          Muestra stock actual y ubicación física completa (bodega, pasillo,
          estante)
        </p>
        <p>Incluye últimos 10 movimientos de inventario del producto</p>
        <p>
          Datos de auditoría: usuario creador, fechas de creación y modificación
        </p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU003:</h2>
        <p>
          El diagrama CU003 describe el proceso de obtener un producto
          específico por su ID desde el sistema de inventario. El usuario inicia
          el flujo al solicitar la edición de un producto desde la tabla de
          listado, enviando el ID del producto a consultar. El sistema recibe
          esta solicitud y valida que el ID sea válido antes de proceder con la
          consulta en la base de datos. Una vez validado el ID, el sistema
          ejecuta la función obtenerProductoPorId() para recuperar la
          información completa del producto desde la base de datos. Tras obtener
          los datos, el sistema llena automáticamente el formulario de edición
          con toda la información del producto, permitiendo al usuario
          visualizar y modificar los datos de manera eficiente. Este proceso
          garantiza que se acceda únicamente a productos existentes y que la
          información mostrada sea siempre precisa y actualizada.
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
export default RFTres;
