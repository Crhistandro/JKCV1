import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/19.png";
import imagen_dos from "../../../assets/estructura_casos_usos/19.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/19.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF19() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-19</h2>
        <p> El sistema debe permitir el inicio de sesión.</p>
        <br></br>
        <h2>Historia de usuario 19: Inicio de sesión</h2>
        <p>
          Como usuario, quiero iniciar sesión en el sistema, para acceder a las
          funcionalidades según mis permisos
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
        <h2>Inicio de sesión:</h2>
        <p>Valida credenciales comparando email y contraseña encriptada</p>
        <p>Genera token JWT válido por 24 horas al autenticar exitosamente</p>
        <p>
          Bloquea cuenta temporalmente tras 5 intentos fallidos consecutivos
        </p>
        <p>Registra fecha, hora, IP y dispositivo del inicio de sesión</p>
        <p>Establece cookie de sesión segura para aplicaciones web</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU019:</h2>
        <p>
          El diagrama CU019 describe el proceso completo de inicio de sesión de
          usuarios en el sistema. El usuario accede a la página de login e
          ingresa sus credenciales (usuario y contraseña) en el formulario
          correspondiente. El sistema valida estas credenciales consultando la
          base de datos para verificar su autenticidad y vigencia. Una vez
          validadas las credenciales, el sistema genera un token JWT válido que
          se almacena en el localStorage del navegador para mantener la sesión
          activa. El usuario es redirigido automáticamente al dashboard
          principal del sistema, mientras se registra el acceso en los logs de
          auditoría para mantener un control de los ingresos al sistema y
          garantizar la seguridad de las sesiones.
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
export default RF19;
