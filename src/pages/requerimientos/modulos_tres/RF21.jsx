import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/21.png";
import imagen_dos from "../../../assets/estructura_casos_usos/21.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/21.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF21() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-21</h2>
        <p>El sistema debe permitir la validación de credenciales</p>
        <br></br>
        <h2>Historia de usuario 21: Validación de credenciales</h2>
        <p>
          Como sistema, quiero validar credenciales, para verificar la identidad
          de los usuarios que intentan acceder.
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
        <h2>Validación de credenciales:</h2>
        <p>Usuario debe existir en base de datos con estado "Activo"</p>
        <p>Compara contraseña ingresada con hash almacenado usando bcrypt</p>
        <p>
          Retorna objeto con true/false y mensaje descriptivo en caso de error
        </p>
        <p>Incrementa contador de intentos fallidos en cada intento erróneo</p>
        <p>Reinicia contador de intentos al acceder exitosamente</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU021:</h2>
        <p>
          El diagrama CU021 describe el proceso de validación de credenciales de
          usuario en el sistema. El flujo inicia cuando el usuario envía su
          nombre de usuario y contraseña a través del formulario de inicio de
          sesión. El sistema de autenticación recibe estas credenciales, valida
          que el formato de los datos ingresados sea correcto y consulta la base
          de datos para verificar la existencia del usuario. Si el usuario
          existe, el sistema compara la contraseña ingresada con la almacenada
          de manera segura en la base de datos. Finalmente, el sistema determina
          si las credenciales son válidas o no, y retorna al usuario el
          resultado de la validación, permitiendo o denegando el acceso.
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
export default RF21;
