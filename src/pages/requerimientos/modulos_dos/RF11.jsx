import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/11.png";
import imagen_dos from "../../../assets/estructura_casos_usos/11.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/11.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF11() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-11</h2>
        <p>El sistema debe permitir registrar un nuevo producto.</p>
        <br></br>
        <h2>Historia de usuario 11: Crear un nuevo usuario</h2>
        <p>
          Como administrador, quiero crear un nuevo usuario, para dar acceso al
          sistema a nuevos empleados.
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
        <h2>Crear nuevo usuario:</h2>
        <p>Email debe ser único en sistema y con formato válido</p>
        <p>
          Contraseña requiere 8+ caracteres, mayúscula, minúscula, número y
          símbolo
        </p>
        <p>Asigna rol "Usuario" por defecto si no se especifica otro</p>
        <p>Estado inicial "Activo" permite inicio de sesión inmediato</p>
        <p>Envía email de confirmación con instrucciones de acceso</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU011:</h2>
        <p>
          El diagrama CU011 describe el proceso de creación de un nuevo usuario
          en el sistema por parte de un administrador. El administrador accede
          al módulo de gestión de usuarios y completa la información requerida
          en el formulario, incluyendo la asignación de un rol específico al
          usuario. El sistema valida que todos los datos obligatorios estén
          completos y verifica que las contraseñas ingresadas coincidan entre
          sí. Una vez superadas las validaciones, el administrador envía el
          formulario y el sistema procede a crear el usuario en la base de datos
          con toda la información proporcionada. Este flujo garantiza que cada
          nuevo usuario sea registrado con los permisos adecuados y que cumpla
          con todos los requisitos de seguridad establecidos en el sistema.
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
export default RF11;
