import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/58.png";
import imagen_dos from "../../../assets/estructura_casos_usos/58.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/58.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF58() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de servicios generales</h1>
        <h2>Requerimiento RF-58</h2>
        <p>
          El sistema debe permitir generar un combo de ciudades por
          departamento.
        </p>
        <br></br>
        <h2>
          Historia de usuario 58: Generar un combo de ciudades por departamento
        </h2>
        <p>
          Como desarrollador, quiero generar un combo de ciudades por
          departamento, para facilitar la selección de ubicación específica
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
        <h2> Generar combo de ciudades por departamento:</h2>
        <p>Filtrado dinámico basado en departamento seleccionado</p>
        <p>Orden alfabético por nombre de la ciudad</p>
        <p>Jerarquía completa: País → Departamento → Ciudad</p>
        <p>Búsqueda por nombre mientras el usuario escribe</p>
        <p>Incluye código postal para ciudades principales</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU058:</h2>
        <p>
          El diagrama CU058 describe el proceso de generación dinámica de un
          combo de ciudades filtradas por departamento seleccionado. El proceso
          inicia cuando el usuario selecciona un departamento específico en el
          formulario, lo que detecta el cambio y activa la solicitud de ciudades
          correspondientes a ese departamento. El sistema consulta la base de
          datos para obtener las ciudades filtradas exclusivamente por el
          departamento seleccionado. Una vez obtenidos los datos, el sistema
          actualiza automáticamente el combo de ciudades, poblándolo solo con
          las opciones válidas para el departamento elegido. Finalmente, el
          usuario puede seleccionar la ciudad específica que necesita,
          completando así la jerarquía geográfica de país-departamento-ciudad y
          garantizando datos consistentes en los formularios del sistema.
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
export default RF58;
