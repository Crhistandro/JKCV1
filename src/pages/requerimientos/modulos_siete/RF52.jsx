import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/52.png";
import imagen_dos from "../../../assets/estructura_casos_usos/52.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/52.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF52() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de categorías</h1>
        <h2>Requerimiento RF-52</h2>
        <p>
          El sistema debe permitir la validación del modelo de una categoría.
        </p>
        <br></br>
        <h2>Historia de usuario 52: Validación del modelo de una categoría</h2>
        <p>
          Como administrador, quiero eliminar una categoría por ID, para remover
          clasificaciones obsoletas de productos.{" "}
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
        <h2>Validación modelo de categoría:</h2>
        <p>Campos obligatorios: nombre, estado deben estar completos</p>
        <p>Estructura jerárquica válida sin ciclos o referencias circulares</p>
        <p>Valida que no existan ciclos en la jerarquía de categorías</p>
        <p>Nombres deben ser únicos dentro del mismo nivel padre</p>
        <p>Usado antes de guardar para prevenir datos inconsistentes</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU052:</h2>
        <p>
          El diagrama CU052 describe el proceso de validación del modelo de una
          categoría en el sistema. El sistema envía una petición con los datos
          de la categoría al validador de modelos, donde se deserializan los
          datos al modelo correspondiente para su procesamiento. El validador
          verifica inicialmente que todos los campos obligatorios estén
          completos y cumplan con los formatos requeridos. Posteriormente, el
          validador aplica reglas de negocio personalizadas específicas para las
          categorías, generando errores de validación detallados si se detectan
          incumplimientos. Finalmente, el sistema recibe una respuesta con los
          errores identificados o una confirmación de validación exitosa,
          permitiendo proceder con el registro o indicando las correcciones
          necesarias para cumplir con los estándares del sistema.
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
export default RF52;
