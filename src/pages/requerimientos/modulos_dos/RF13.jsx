import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/13.png";
import imagen_dos from "../../../assets/estructura_casos_usos/13.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/13.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF13() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-13</h2>
        <p>El sistema debe permitir actualizar la información de un usuario</p>
        <br></br>
        <h2>Historia de usuario 13: Actualizar la información de un usuario</h2>
        <p>
          Como administrador, quiero actualizar la información de un usuario,
          para mantener los datos del personal actualizados.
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
        <h2>Actualizar información de usuario:</h2>
        <p>Email principal no es modificable para mantener integridads</p>
        <p>
          Campos editables: nombre completo, teléfono, dirección, preferencias
        </p>
        <p>
          Fecha de última modificación se actualiza automáticamente al guardar
        </p>
        <p>
          Valida formato de teléfono y datos de dirección antes de actualizar
        </p>
        <p>Notifica al usuario vía email cuando se modifican datos críticos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU013:</h2>
        <p>
          El diagrama CU013 describe el proceso de actualización de la
          información de un usuario existente en el sistema. El administrador,
          previamente autenticado y con los permisos de gestión
          correspondientes, modifica los datos del usuario cargado en el
          formulario. El sistema valida que la información ingresada sea válida
          antes de proceder con la actualización. Una vez confirmada la validez
          de los datos, el sistema actualiza el usuario en la base de datos,
          crea un registro de auditoría que documenta los cambios realizados y
          recarga la tabla de usuarios para reflejar las modificaciones.
          Finalmente, se muestra una notificación de éxito al administrador,
          confirmando que la actualización se completó correctamente y que los
          cambios han sido aplicados en el sistema.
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
export default RF13;
