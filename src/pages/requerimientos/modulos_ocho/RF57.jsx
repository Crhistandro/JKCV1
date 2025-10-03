import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/57.png";
import imagen_dos from "../../../assets/estructura_casos_usos/57.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/57.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF57() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios generales</h1>
        <h2>Requerimiento RF-57</h2>
        <p>
          El sistema debe permitir generar un combo de departamentos por país.
        </p>
        <br></br>
        <h2>
          Historia de usuario 57: Generar un combo de departamentos por país
        </h2>
        <p>
          Como desarrollador, quiero generar un combo de departamentos por país,
          para facilitar la selección regional específica.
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
        <h2>Generar combo de departamentos por país:</h2>
        <p>Filtrado dinámico basado en país seleccionado</p>
        <p>Orden alfabético por nombre del departamento</p>
        <p>Actualización en tiempo real al cambiar selección de país</p>
        <p>Formato estándar: value=ID, text=Nombre departamento</p>
        <p>Incluye código regional si aplica para el país</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU057:</h2>
        <p>
          El diagrama CU057 describe el proceso de generación dinámica de un
          combo de departamentos filtrados por país seleccionado. El proceso
          inicia cuando el usuario selecciona un país específico en el
          formulario, lo que detecta el cambio y activa la solicitud de
          departamentos correspondientes a ese país. El sistema consulta la base
          de datos para obtener los departamentos filtrados exclusivamente por
          el país seleccionado. Una vez obtenidos los datos, el sistema
          actualiza automáticamente el combo de departamentos, poblándolo solo
          con las opciones válidas para el país elegido. Finalmente, el usuario
          puede seleccionar el departamento específico que necesita,
          garantizando una jerarquía geográfica correcta y datos consistentes en
          los formularios del sistema.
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
export default RF57;
