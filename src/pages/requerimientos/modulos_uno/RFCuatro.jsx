import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/4.png";
import imagen_dos from "../../../assets/estructura_casos_usos/4.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/4.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFCuatro() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-4</h2>
        <p>
          El sistema debe permitir actualizar la información de un producto.
        </p>
        <br></br>
        <h2>Historia de usuario 4: Actualizar la información de un producto</h2>
        <p>
          Como usuario del sistema, quiero actualizar la información de un
          producto, para mantener los datos del inventario precisos y
          actualizados.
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
        <h2>Actualizar información de producto</h2>
        <p>
          ID del producto es inmodificable para mantener integridad referencial
        </p>
        <p>Campos editables incluyen nombre, descripción, precio y categoría</p>
        <p>
          Sistema registra usuario que modifica y fecha/hora exacta de cambio
        </p>
        <p>
          Valida que nuevos datos cumplan con reglas de negocio antes de guardar
        </p>
        <p>Mantiene valor anterior en auditoría para trazabilidad</p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU004:</h2>
        <p>
          El diagrama CU004 describe el proceso completo para actualizar la
          información de un producto existente en el sistema. El usuario
          modifica los campos deseados del producto en el formulario de edición
          y envía los cambios mediante el formulario de actualización. El
          sistema detecta automáticamente el IdProducto a modificar y establece
          el IdUsuarioModificación para registrar la trazabilidad de la
          modificación. Posteriormente, el sistema ejecuta la función
          actualizarProducto() que se encarga de aplicar los cambios en la base
          de datos, garantizando que la información del producto quede
          actualizada correctamente. Una vez completada la actualización en la
          base de datos, el sistema recarga la tabla de productos para reflejar
          los cambios realizados, asegurando que la vista del usuario muestre
          siempre la información más reciente y consistente del inventario.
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
export default RFCuatro;
