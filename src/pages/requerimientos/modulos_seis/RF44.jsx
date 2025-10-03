import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/44.png";
import imagen_dos from "../../../assets/estructura_casos_usos/44.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/44.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF44() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-44</h2>
        <p> El sistema debe permitir actualizar una bodega por ID.</p>
        <br></br>
        <h2>Historia de usuario 44: Actualizar una bodega por ID</h2>
        <p>
          Como administrador, quiero actualizar una bodega por ID, para
          modificar la información de los espacios de almacenamiento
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
        <h2>Actualizar bodega por ID:</h2>
        <p>No permite modificar capacidad si hay productos en la bodega</p>
        <p>Campos actualizables: nombre, ubicación, descripción, estado</p>
        <p>Valida que nuevos datos no generen conflictos con otras bodegas</p>
        <p>Registra historial de cambios para auditoría</p>
        <p>Notifica a inventario sobre cambios críticos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU0:</h2>
        <p>
          El diagrama CU044 describe el proceso de actualización de una bodega
          existente en el sistema. El administrador accede al listado de bodegas
          y selecciona la bodega específica que desea modificar. El sistema
          carga automáticamente los datos actuales de la bodega en el formulario
          de edición, permitiendo al administrador realizar los cambios
          necesarios en la información. Una vez realizadas las modificaciones,
          el administrador envía el formulario actualizado y el sistema valida
          que los cambios cumplan con los requisitos establecidos. Tras la
          validación exitosa, el sistema ejecuta la función actualizarBodega()
          para aplicar las actualizaciones en la base de datos, garantizando que
          la información de la bodega quede correctamente actualizada y
          disponible para las operaciones de inventario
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
export default RF44;
