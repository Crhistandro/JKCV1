import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/50.png";
import imagen_dos from "../../../assets/estructura_casos_usos/50.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/50.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF50() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de categorías</h1>
        <h2>Requerimiento RF-50</h2>
        <p>El sistema debe permitir actualizar una categoría.</p>
        <br></br>
        <h2>Historia de usuario 50: Actualizar una categoría</h2>
        <p>
          Como administrador, quiero actualizar una categoría, para modificar
          las clasificaciones existentes de productos.{" "}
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
        <h2>Actualizar categoría:</h2>
        <p>
          No permite modificar jerarquía si la categoría tiene subcategorías
        </p>
        <p>Campos actualizables: nombre, descripción, estado, imagen</p>
        <p>Valida unicidad del nombre dentro del mismo nivel</p>
        <p>Actualiza rutas jerárquicas de todas las subcategorías</p>
        <p>Notifica a productos sobre cambios en la categoría</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU050:</h2>
        <p>
          El diagrama CU050 describe el proceso de actualización de una
          categoría existente en el sistema. El administrador accede al listado
          de categorías y selecciona la categoría específica que desea
          modificar. El sistema carga automáticamente los datos actuales de la
          categoría en el formulario de edición, permitiendo al administrador
          realizar los cambios necesarios en la información. Una vez realizadas
          las modificaciones, el administrador envía el formulario actualizado y
          el sistema valida que los cambios cumplan con los requisitos
          establecidos. Tras la validación exitosa, el sistema procede a
          actualizar la categoría en la base de datos con la nueva información,
          garantizando que los cambios queden registrados correctamente y estén
          disponibles inmediatamente para la clasificación de productos.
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
export default RF50;
