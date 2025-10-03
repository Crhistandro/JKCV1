import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/1.png";
import imagen_dos from "../../../assets/estructura_casos_usos/1.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/1.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFUno() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-1</h2>
        <p>El sistema debe permitir registrar un nuevo producto.</p>
        <br></br>
        <h2>Historia de usuario 1: Registrar un nuevo producto</h2>
        <p>
          Como usuario del sistema, quiero registrar un nuevo producto, para
          mantener actualizado el inventario con los artículos disponibles
        </p>
      </header>
      <article class="article">
        <h2>Diagrama Casos de Uso</h2>
        <p>
          <img src={imagen_uno} alt="imagen" />
        </p>
      </article>
      <aside class="aside izquierda">
        <h1>CRITERIOS DE ACEPTACION</h1>
        <h2>Registrar nuevo producto:</h2>
        <p>
          Campos obligatorios deben incluir nombre, precio, categoría y ser
          validados
        </p>
        <p>Sistema genera código EAN único de 13 dígitos automáticamente</p>
        <p>Stock inicial debe ser numérico y mayor o igual a cero</p>
        <p>Producto queda disponible para consulta y venta inmediatamente</p>
        <p>Datos se almacenan en base de datos con timestamp de creación</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU001:</h2>
        <p>
          El diagrama CU001 describe el proceso completo para registrar un nuevo
          producto en el sistema de inventario, comenzando cuando el usuario
          accede al módulo de gestión de productos y completa el formulario con
          información esencial como nombre, categoría, ubicación, cantidad y
          observaciones. El sistema automatiza aspectos críticos mediante la
          generación de un código EAN-13 único y la validación de campos
          obligatorios, garantizando la integridad de los datos antes del envío.
          Finalmente, al enviar el formulario, la información se registra
          permanentemente en la base de datos a través de la función
          registrarProducto(), completando así el ciclo de incorporación del
          producto al inventario. Este flujo asegura que cada nuevo ítem quede
          correctamente documentado y disponible para su gestión futura dentro
          del sistema, manteniendo la consistencia y confiabilidad de los datos
          del inventario.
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
export default RFUno;
