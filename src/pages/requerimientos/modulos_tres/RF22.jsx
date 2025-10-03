import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/22.png";
import imagen_dos from "../../../assets/estructura_casos_usos/22.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/22.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF22() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-22</h2>
        <p>El sistema debe permitir crear un nuevo rol.</p>
        <br></br>
        <h2>Historia de usuario 22: Crear un nuevo rol</h2>
        <p>
          Como administrador, quiero crear un nuevo rol, para definir diferentes
          niveles de acceso en el sistema.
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
        <h2>Crear nuevo rol:</h2>
        <p>Nombre del rol debe ser único en el sistema (case insensitive)</p>
        <p>Descripción del rol es obligatoria con mínimo 10 caracteres</p>
        <p>
          Solo usuarios con permiso "crear_roles" pueden ejecutar esta acción
        </p>
        <p>Asigna permisos básicos de "lectura" por defecto al nuevo rol</p>
        <p>Registra en auditoría la creación del nuevo rol</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU022:</h2>
        <p>
          El diagrama CU022 describe el proceso de creación de un nuevo rol en
          el sistema de seguridad. El flujo comienza cuando el administrador
          accede al módulo de gestión de roles para iniciar el registro de un
          nuevo rol. El administrador debe completar el nombre del rol y definir
          su estado (activo o inactivo). Posteriormente, envía el formulario de
          creación al sistema de roles, el cual valida que el nombre del rol sea
          único para evitar duplicidades. Si la validación es exitosa, el
          sistema procede a registrar el nuevo rol en la base de datos, quedando
          disponible para ser utilizado en la asignación de permisos y perfiles
          dentro del sistema.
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
export default RF22;
