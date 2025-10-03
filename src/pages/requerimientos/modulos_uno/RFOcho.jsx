import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/8.png";
import imagen_dos from "../../../assets/estructura_casos_usos/8.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/9.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFOcho() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-8</h2>
        <p>El sistema debe permitir el control de la cantidad de productos.</p>
        <br></br>
        <h2>Historia de usuario 8: Control de la cantidad de producto</h2>
        <p>
          Como usuario del sistema, quiero controlar la cantidad de productos,
          para mantener un registro preciso del stock disponible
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
        <h2>Control de cantidad de productos</h2>
        <p>Stock mínimo configurable por producto con valores personalizados</p>
        <p>Alertas automáticas cuando stock cae below del mínimo establecido</p>
        <p>Bloquea transacciones que generarían valores negativos de stock</p>
        <p>Actualización en tiempo real refleja cambios inmediatamente</p>
        <p>Historial de cambios de stock disponible para consult</p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU008:</h2>
        <p>
          El diagrama CU008 describe el proceso de control y validación de
          cantidades de productos en el sistema de inventario. El usuario
          ingresa la cantidad del producto en el formulario, y el sistema de
          validación verifica en tiempo real que el valor sea un número válido y
          que cumpla con el mínimo requerido de 1 unidad. Si la cantidad es
          inválida, el sistema muestra mensajes de error específicos para guiar
          la corrección. Adicionalmente, el sistema permite filtrar productos
          por rango de cantidad en la tabla de listado, actualizando los filtros
          en tiempo real según los criterios establecidos por el usuario. Este
          flujo garantiza que las cantidades de productos sean siempre valores
          numéricos válidos y cumplan con los requisitos mínimos del negocio,
          mientras proporciona herramientas flexibles para la consulta y
          análisis del inventario por rangos de cantidad.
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
      {/* 
      <footer class="footer">
        <h2>Diagrama de Clases</h2>
        <p>
          <img src={imagen_cinco} alt="imagenes" />
        </p>
      </footer> */}
    </div>
  );
}
export default RFOcho;
