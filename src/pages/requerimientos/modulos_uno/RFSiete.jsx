import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/7.png";
import imagen_dos from "../../../assets/estructura_casos_usos/7.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/7.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFSiete() {
  return (
    <div class="padre">
      <header class="header">
        <h2>Requerimiento RF-7</h2>
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <p>El sistema debe permitir la gestión del código EAN de productos.</p>
        <br></br>
        <h2>Historia de usuario 7: Gestión del código EAN de productos</h2>
        <p>
          Como usuario del sistema, quiero gestionar el código EAN de productos,
          para identificar únicamente cada artículo con código de barras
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
        <h2>Gestión del código EAN</h2>
        <p>Garantiza unicidad de código EAN en toda la base de producto</p>
        <p>
          Valida formato de 13 dígitos numéricos con algoritmo de verificación
        </p>
        <p>Permite búsqueda rápida por código EAN exacto o parcial</p>
        <p>Sistema puede regenerar código si hay duplicidad por importación</p>
        <p>Muestra alerta si código EAN ya existe durante registro</p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU007:</h2>
        <p>
          El diagrama CU007 describe el proceso de gestión y generación
          automática de códigos EAN-13 para productos en el sistema. Cuando se
          detecta que se está creando un producto nuevo (sin idProducto
          asignado), el sistema activa el generador EAN que calcula
          automáticamente el dígito de verificación y genera un código EAN-13
          válido mediante la función generateEAN13(). El código EAN generado se
          asigna automáticamente al campo CodEan del formulario de productos.
          Simultáneamente, el sistema utiliza la librería JsBarcode para
          renderizar visualmente el código de barras correspondiente en el
          formulario, permitiendo al usuario ver la representación gráfica del
          código EAN asignado, lo que facilita su verificación y uso en sistemas
          de escaneo.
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
export default RFSiete;
