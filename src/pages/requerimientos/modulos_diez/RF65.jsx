import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/65.png";
import imagen_dos from "../../../assets/estructura_casos_usos/65.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/65.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF65() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de Terceros</h1>
        <h2>Requerimiento RF-65</h2>
        <p>El sistema debe permitir actualizar un tercero.</p>
        <br></br>
        <h2>Historia de usuario 65: Actualizar un tercero</h2>
        <p>
          Como administrador, quiero actualizar un tercero, para modificar la
          información de entidades externas existentes.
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
        <h2> Actualizar tercero:</h2>
        <p>Identificación principal no puede ser modificada</p>
        <p>Datos validados antes de guardar (email, teléfono, etc.)</p>
        <p>Registro de cambios mantiene histórico de modificaciones</p>
        <p>Notificación por email cuando se modifican datos críticos</p>
        <p>Actualización reflejada en módulos relacionados</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU065:</h2>
        <p>
          El diagrama CU065 describe el proceso de actualización de un tercero
          existente en el sistema. El administrador accede al listado de
          terceros y selecciona el tercero específico que desea modificar. El
          sistema carga automáticamente los datos actuales del tercero en el
          formulario de edición, permitiendo al administrador realizar los
          cambios necesarios en la información. Una vez realizadas las
          modificaciones, el administrador envía el formulario actualizado y el
          sistema valida que los cambios cumplan con los requisitos
          establecidos. Tras la validación exitosa, el sistema procede a
          actualizar el tercero en la base de datos con la nueva información,
          garantizando que los cambios queden registrados correctamente y estén
          disponibles inmediatamente para las operaciones del sistema.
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
export default RF65;
