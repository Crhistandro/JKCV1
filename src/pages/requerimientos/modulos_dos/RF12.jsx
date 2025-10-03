import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/12.png";
import imagen_dos from "../../../assets/estructura_casos_usos/12.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/12.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF12() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-12</h2>
        <p>El sistema debe permitir obtener un usuario por ID.</p>
        <br></br>
        <h2>Historia de usuario 12: Obtener un usuario por ID</h2>
        <p>
          Como administrador, quiero obtener un usuario por ID, para consultar
          información específica de un empleado.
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
        <h2>Obtener usuario por ID:</h2>
        <p>
          Retorna error 404 con mensaje "Usuario no encontrado" si ID no existe
        </p>
        <p>Excluye contraseña y datos sensibles de la respuesta</p>
        <p>Incluye array de roles asignados y permisos efectivos</p>
        <p>Muestra últimas 5 sesiones con fecha, hora y dispositivo</p>
        <p>Datos de contacto y preferencias incluidos en respuesta</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU012:</h2>
        <p>
          El diagrama CU012 describe el proceso de consulta de un usuario
          específico por su ID en el sistema. El administrador solicita la
          consulta de un usuario en particular, proporcionando el ID del usuario
          a consultar. El sistema recibe esta solicitud y valida que el ID sea
          válido antes de proceder con la búsqueda en la base de datos. Una vez
          validado el ID, el sistema ejecuta la consulta en la base de datos
          utilizando el identificador proporcionado. Al encontrar el usuario
          correspondiente, el sistema retorna la información completa del
          usuario solicitado al administrador, entregando todos los datos
          asociados al perfil del usuario para su visualización y gestión.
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
export default RF12;
