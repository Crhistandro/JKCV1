import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/26.png";
import imagen_dos from "../../../assets/estructura_casos_usos/26.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/26.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF26() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-26</h2>
        <p>
          El sistema debe permitir generar un combo de roles para formularios.
        </p>
        <br></br>
        <h2>
          Historia de usuario 26: Generar un combo de roles para formularios
        </h2>
        <p>
          Como desarrollador, quiero generar un combo de roles para formularios,
          para facilitar la selección de roles en interfaces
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
        <h2>Generar combo de roles:</h2>
        <p>Lista simplificada para uso en formularios de usuario</p>
        <p>Solo incluye roles que pueden ser asignados a usuarios</p>
        <p>Formato estándar: value=ID, text=Nombre del ro</p>
        <p>Orden alfabético por nombre para fácil búsqueda</p>
        <p>Excluye roles del sistema y roles técnicos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU026:</h2>
        <p>
          El diagrama CU026 representa el caso de uso para generar un combo de
          roles en los formularios del sistema. El proceso inicia cuando el
          sistema solicita la lista de roles disponibles. Para ello, el sistema
          consulta el servicio de autenticación, el cual obtiene todos los roles
          activos registrados. Una vez recopilada la información, los datos se
          formatean en una estructura adecuada para desplegarlos como un menú
          desplegable (dropdown). Posteriormente, se retorna la lista
          estructurada de roles al sistema, que finalmente muestra las opciones
          en los formularios de usuario, permitiendo al usuario seleccionar el
          rol correspondiente en el contexto del formulario. De esta forma, se
          asegura que los formularios siempre presenten al usuario solo los
          roles válidos y activos, facilitando la gestión de permisos y evitando
          inconsistencias en la asignación de roles.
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
export default RF26;
