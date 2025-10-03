import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/5.png";
import imagen_dos from "../../../assets/estructura_casos_usos/5.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/5.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RFCinco() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de productos</h1>
        <h2>Requerimiento RF-5</h2>
        <p>El sistema debe permitir eliminar un producto por ID.</p>
        <br></br>
        <h2>Historia de usuario 5: Eliminar un producto por ID</h2>
        <p>
          Como usuario del sistema, quiero eliminar un producto por ID, para
          remover artículos obsoletos del inventario.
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
        <h2>Eliminar producto por ID</h2>
        <p>
          Aplica eliminación lógica cambiando estado a "inactivo" en lugar de
          borrar
        </p>
        <p>
          Impide eliminación si producto tiene stock mayor a cero en cualquier
          bodega
        </p>
        <p>Registra usuario que ejecuta eliminación y motivo si es requerido</p>
        <p>
          Notifica a módulos de ventas e inventario sobre el cambio de estado
        </p>
        <p>
          Producto eliminado no aparece en búsquedas pero mantiene datos
          históricos
        </p>
      </aside>

      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU005:</h2>
        <p>
          El diagrama CU005 describe el proceso de eliminación de un producto
          específico por su ID en el sistema de inventario. El usuario inicia el
          flujo al seleccionar la opción de eliminar un producto desde la tabla
          de listado, lo que genera un evento que es recibido por el sistema. El
          sistema valida que el producto tenga un ID válido antes de proceder
          con la eliminación, garantizando la integridad de la operación. Una
          vez validado el ID, el sistema ejecuta la función onEliminar() que
          emite un evento de eliminación y posteriormente llama a
          eliminarProductoPorId() para realizar la eliminación física o lógica
          del producto en la base de datos. Finalmente, el sistema recarga la
          tabla de productos para reflejar los cambios, mostrando la lista
          actualizada sin el producto eliminado y manteniendo la consistencia de
          la información en el inventario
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
export default RFCinco;
