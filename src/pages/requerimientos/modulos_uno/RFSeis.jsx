import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/6.png";
import imagen_dos from "../../../assets/estructura_casos_usos/6.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/6.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFSeis() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-6</h2>
        <p>El sistema debe permitir la validación de datos de producto.</p>
        <br></br>
        <h2>Historia de usuario 6: Validación de datos de product</h2>
        <p>
          Como usuario del sistema, quiero que se validen los datos del
          producto, para asegurar la integridad de la información ingresada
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
        <h2>Validación de datos de producto</h2>
        <p>Precio debe ser numérico, mayor a cero y con máximo dos decimales</p>
        <p>Stock en bodegas no puede ser negativo en ningún momento</p>
        <p>Código EAN debe pasar validación de formato y dígito verificador</p>
        <p>
          Campos obligatorios marcados con "*" deben ser completados antes de
          enviar
        </p>
        <p>Validación en frontend y backend para garantizar integridad</p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU00:6</h2>
        <p>
          El diagrama CU006 describe el proceso de validación de datos durante
          el llenado del formulario de productos. El usuario ingresa los datos
          del producto en el formulario, y el sistema de validación verifica en
          tiempo real que se cumplan todas las reglas de negocio establecidas.
          La validación incluye verificar que los campos obligatorios
          (NomProducto, IdCategoria, UbicacionProducto) estén completos y que la
          cantidad sea un valor mayor o igual a 1. El sistema muestra mensajes
          de error específicos para cada campo que no cumpla con las
          validaciones, guiando al usuario en la corrección de los datos.
          Simultáneamente, el botón de envío del formulario se habilita o
          deshabilita automáticamente según el resultado de las validaciones,
          previniendo el envío del formulario hasta que todos los errores hayan
          sido corregidos y los datos cumplan con los requisitos establecidos.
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
export default RFSeis;
