import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/10.png";
import imagen_dos from "../../../assets/estructura_casos_usos/10.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/10.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF10() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-10</h2>
        <p>
          El sistema debe permitir la auditoría de modificaciones de productos.
        </p>
        <br></br>
        <h2>Historia de usuario 10: Auditoría de modificaciones de producto</h2>
        <p>
          Como administrador, quiero auditar las modificaciones de productos,
          para rastrear quién y cuándo se realizaron cambios en el inventario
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
        <h2>Auditoría de modificaciones</h2>
        <p>
          Registra campo modificado, valor anterior, nuevo valor y tipo de
          cambio
        </p>
        <p>Captura automáticamente usuario, fecha, hora e IP de modificación</p>
        <p>Historial consultable por producto con filtros por fecha y usuari</p>
        <p>Datos se retienen por 2 años según política de retención</p>
        <p>Exportable a formatos PDF y Excel para auditorías externas</p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU010:</h2>
        <p>
          El diagrama CU010 describe el proceso de auditoría de modificaciones
          de productos en el sistema. El AutoService obtiene automáticamente el
          ID del usuario autenticado y registra tanto la creación como la
          modificación de productos, incluyendo un timestamp preciso y la
          identificación del usuario responsable. Toda esta información de
          auditoría se incluye en el DTO (Data Transfer Object) antes de ser
          enviada al backend. El sistema de auditoría recibe esta información y
          se encarga de registrar cada operación en la base de datos,
          manteniendo un historial completo y trazable de todos los cambios
          realizados en los productos. Este proceso garantiza la completa
          trazabilidad de las operaciones, permitiendo conocer qué usuario
          realizó cada modificación y en qué momento específico, cumpliendo con
          requerimientos de control y seguridad del sistema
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
export default RF10;
