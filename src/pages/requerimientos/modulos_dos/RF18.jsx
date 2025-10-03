import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/18.png";
import imagen_dos from "../../../assets/estructura_casos_usos/18.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/18.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF18() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-18</h2>
        <p>El sistema debe permitir obtener un usuario por ID de tercero.</p>
        <br></br>
        <h2>Historia de usuario 18: Obtener un usuario por ID de tercero</h2>
        <p>
          Como sistema, quiero obtener un usuario por ID de tercero, para
          vincular usuarios con entidades externas.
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
        <h2>Obtener usuario por ID de tercero:</h2>
        <p>Relación usuario-tercero debe existir en base de datos</p>
        <p>Error 404 si no encuentra relación entre usuario y tercero</p>
        <p>Retorna datos completos de usuario con información de perfil</p>
        <p>Incluye información del tercero asociado en la respuesta</p>
        <p>Usado para integración con módulo de tercero</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU018:</h2>
        <p>
          El diagrama CU018 describe el proceso de obtención de un usuario
          mediante su ID de tercero asociado. El sistema recibe el ID de tercero
          para realizar la consulta y valida que este identificador sea válido
          antes de proceder. El servicio de usuarios consulta la tabla de
          usuarios utilizando el ID de tercero proporcionado, verificando la
          existencia de la relación entre el usuario y el tercero. Una vez
          confirmada la relación, el sistema retorna la información completa del
          usuario asociado al tercero, manteniendo la integridad referencial
          entre ambas entidades. Finalmente, se registra la consulta realizada
          para mantener un historial de las operaciones y asegurar la
          trazabilidad del proceso de consulta en el sistema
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
export default RF18;
