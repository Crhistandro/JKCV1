import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/40.png";
import imagen_dos from "../../../assets/estructura_casos_usos/40.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/40.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF40() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de submódulos</h1>
        <h2>Requerimiento RF-40</h2>
        <p> El sistema debe permitir eliminar un submódulo.</p>
        <br></br>
        <h2>Historia de usuario 40: Eliminar un submódulo</h2>
        <p>
          Como administrador, quiero eliminar un submódulo, para remover
          funcionalidades obsoletas del sistema.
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
        <h2>Eliminar submódulo:</h2>
        <p>Aplica eliminación lógica manteniendo datos históricos</p>
        <p>No afecta la integridad del módulo padre asociado</p>
        <p>Registro de auditoría con usuario y fecha de eliminación</p>
        <p>Revoca permisos asociados al submódulo eliminado</p>
        <p>Notifica a sistemas de seguridad sobre la eliminación</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU040:</h2>
        <p>
          El diagrama CU040 describe el proceso de eliminación de un submódulo
          del sistema. El administrador accede al listado de submódulos y
          selecciona el submódulo específico que desea eliminar. El sistema
          solicita una confirmación de eliminación para prevenir acciones
          accidentales y realiza una validación crítica para verificar la
          ausencia de dependencias de permisos asociadas al submódulo. Una vez
          confirmada la eliminación y validada la ausencia de dependencias, el
          sistema procede a eliminar el submódulo de la base de datos.
          Posteriormente, actualiza la estructura de navegación para reflejar
          los cambios, eliminando el submódulo de la interfaz y asegurando que
          ya no esté disponible para los usuarios. Este proceso garantiza que
          las eliminaciones se realicen de manera controlada y segura,
          manteniendo la integridad del sistema de permisos y navegación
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
export default RF40;
