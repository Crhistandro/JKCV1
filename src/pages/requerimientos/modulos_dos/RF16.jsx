import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/16.png";
import imagen_dos from "../../../assets/estructura_casos_usos/16.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/16.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF16() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-16</h2>
        <p>El sistema debe permitir la validación de un usuario existente.</p>
        <br></br>
        <h2>Historia de usuario 16: Validación de un usuario existente</h2>
        <p>
          Como sistema, quiero validar un usuario existente, para verificar la
          autenticidad de las credenciales.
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
        <h2>Validación de usuario existente:</h2>
        <p>Verifica existencia por ID de usuario o dirección de email</p>
        <p>Valida estado activo/inactivo del usuario encontrado</p>
        <p>Retorna true/false más información básica del usuario</p>
        <p>
          Respuesta rápida en menos de 100ms para verificación en tiempo real
        </p>
        <p>
          Usado durante login y procesos que requieren validación de usuario
        </p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU016:</h2>
        <p>
          El diagrama CU016 describe el proceso de validación de la existencia
          de un usuario en el sistema. El sistema recibe una solicitud de
          validación y extrae los criterios de validación especificados para
          verificar la existencia del usuario. El validador de usuarios consulta
          la base de datos en busca de coincidencias con los criterios
          proporcionados, verificando simultáneamente la unicidad de los datos.
          Durante el proceso, se valida el formato de todos los campos
          requeridos para garantizar que cumplan con los estándares
          establecidos. El sistema retorna el resultado de la validación
          indicando si el usuario existe o no, y registra el intento de
          validación para mantener un historial de las consultas realizadas,
          asegurando la trazabilidad del proceso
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
export default RF16;
