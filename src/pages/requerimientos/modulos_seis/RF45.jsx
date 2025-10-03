import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/45.png";
import imagen_dos from "../../../assets/estructura_casos_usos/45.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/45.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF45() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-45</h2>
        <p> El sistema debe permitir eliminar una bodega por ID.</p>
        <br></br>
        <h2>Historia de usuario 45: Eliminar una bodega por ID</h2>
        <p>
          Como administrador, quiero eliminar una bodega por ID, para remover
          espacios de almacenamiento obsoletos.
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
        <h2> Eliminar bodega por ID:</h2>
        <p>Solo permite eliminación si la bodega está completamente vacía</p>
        <p>Aplica eliminación lógica cambiando estado a "Inactiva"</p>
        <p>Registro de auditoría con motivo de eliminación</p>
        <p>Notifica a sistema de inventario sobre la eliminación</p>
        <p>Ofrece opción de transferir productos a otra bodega</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU0:</h2>
        <p>
          El diagrama CU045 describe el proceso de eliminación de una bodega por
          ID en el sistema. El administrador accede al listado de bodegas y
          selecciona la bodega específica que desea eliminar. El sistema
          solicita una confirmación de eliminación para prevenir acciones
          accidentales y garantizar que la operación sea intencional. Una vez
          confirmada la eliminación, el sistema ejecuta la función
          eliminarBodega() para realizar la eliminación de la bodega en la base
          de datos. Posteriormente, el sistema actualiza automáticamente la
          lista de bodegas para reflejar el cambio, eliminando la bodega de la
          visualización y asegurando que la información mostrada esté siempre
          actualizada y consistente con el estado real del inventario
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
export default RF45;
