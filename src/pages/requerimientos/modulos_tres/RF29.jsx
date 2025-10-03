import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/29.png";
import imagen_dos from "../../../assets/estructura_casos_usos/29.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/29.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF29() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-29</h2>
        <p>El sistema debe permitir consultar el menú por rol.</p>
        <br></br>
        <h2>Historia de usuario 29: Consultar el menú por rol</h2>
        <p>
          Como usuario, quiero consultar el menú por rol, para ver solo las
          opciones disponibles según mis permisos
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
        <h2>Consultar menú por rol</h2>
        <p>Genera menú dinámico basado en permisos del rol del usuario</p>
        <p>Solo muestra módulos y opciones para los que tiene permiso</p>
        <p>Estructura jerárquica completa con módulos y submódulo</p>
        <p>Orden definido por posición configurada en base de datos</p>
        <p>Incluye íconos, rutas y etiquetas para cada ítem del menú</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU029:</h2>
        <p>
          El diagrama CU029 corresponde al caso de uso Consultar el menú por
          rol. El proceso inicia cuando el usuario autenticado accede al sistema
          iniciando sesión. Una vez validada su identidad, el sistema obtiene el
          rol del usuario y consulta en la base de datos el menú correspondiente
          a dicho rol. Con la información obtenida, el sistema de navegación
          filtra las opciones de menú disponibles de acuerdo con los permisos
          asociados al rol. Luego, organiza y estructura el menú de forma
          jerárquica para que sea claro y fácil de usar. Posteriormente, el
          usuario recibe un menú personalizado, adaptado a su perfil y permisos
          específicos, y finalmente el sistema renderiza la navegación
          apropiada, asegurando que el usuario solo pueda acceder a las
          funciones que le están permitidas.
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
export default RF29;
