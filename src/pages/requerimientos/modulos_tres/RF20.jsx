import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/20.png";
import imagen_dos from "../../../assets/estructura_casos_usos/20.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/20.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF20() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-20</h2>
        <p>El sistema debe permitir la generación de tokens JWT</p>
        <br></br>
        <h2>Historia de usuario 20: Generación de tokens JWT</h2>
        <p>
          Como sistema, quiero generar tokens JWT, para autenticar y autorizar
          las sesiones de usuario de forma segura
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
        <h2>Generación de tokens JWT:</h2>
        <p>Token incluye claims: userId, email, roles, permisos y expiración</p>
        <p>Tiempo de expiración configurable por ambiente (dev/prod)</p>
        <p>Firma válida usando algoritmo HS256 y clave secreta segura</p>
        <p>Incluye fecha de emisión (iat) y expiración (exp) en payload</p>
        <p>Token puede ser refrescado antes de su expiración</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU020:</h2>
        <p>
          El diagrama CU020 describe el proceso de generación de tokens JWT para
          la autenticación en el sistema. El sistema de autenticación recibe una
          solicitud de generación de token y valida que el usuario esté
          correctamente autenticado. Luego, extrae la información relevante del
          usuario como ID, rol y permisos para construir el payload del token
          JWT. El servicio JWT se encarga de firmar el token utilizando una
          clave secreta de seguridad y establece una fecha de expiración
          específica para el token generado. Una vez completado este proceso, el
          sistema retorna el token JWT generado al solicitante, permitiendo su
          uso para acceder a los recursos protegidos del sistema durante el
          período de validez establecido.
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
export default RF20;
