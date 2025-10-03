import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/72.png";
import imagen_dos from "../../../assets/estructura_casos_usos/72.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/72.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF72() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-72</h2>
        <p>
          El sistema debe permitir la validación automática de modelos de
          usuario.
        </p>
        <br></br>
        <h2>
          Historia de usuario 72: Validación automática de modelos de usuario
        </h2>
        <p>
          Como sistema, quiero validar automáticamente los modelos de usuario,
          para asegurar la integridad de los datos ingresados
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
        <h2>Validación automática de modelos de usuario:</h2>
        <p>Data annotations para validación declarativa en modelos</p>
        <p>Validación automática en endpoints usando ModelState</p>
        <p>Mensajes de error claros y específicos por cada validación</p>
        <p>Validación personalizada para reglas de negocio complejas</p>
        <p>Prevención de over-posting usando binding específico</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU072:</h2>
        <p>
          El diagrama CU072 describe el proceso de validación automática de
          modelos de usuario en el sistema. El proceso inicia cuando se envía
          una petición con los datos del usuario, los cuales son deserializados
          al modelo correspondiente para su procesamiento. El sistema verifica
          automáticamente los atributos de validación como Required,
          StringLength y EmailAddress para asegurar el cumplimiento de las
          reglas básicas. Posteriormente, se aplican reglas de negocio
          personalizadas específicas para los usuarios, generando errores de
          validación detallados si se detectan incumplimientos. El controlador
          recibe la respuesta con los errores identificados o una confirmación
          de validación exitosa, permitiendo proceder con el registro del
          usuario o indicando las correcciones necesarias para cumplir con los
          estándares del sistema.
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
export default RF72;
