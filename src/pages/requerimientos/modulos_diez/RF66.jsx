import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/66.png";
import imagen_dos from "../../../assets/estructura_casos_usos/66.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/66.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF66() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de Terceros</h1>
        <h2>Requerimiento RF-66</h2>
        <p>El sistema debe permitir eliminar un tercero por ID.</p>
        <br></br>
        <h2>Historia de usuario Eliminar un tercero por ID</h2>
        <p>
          Como administrador, quiero eliminar un tercero por ID, para remover
          entidades externas obsoletas del sistema.{" "}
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
        <h2>Eliminar tercero por ID:</h2>
        <p>Aplica eliminación lógica cambiando estado a "Inactivo"</p>
        <p>Verifica que no tenga transacciones pendientes activas</p>
        <p>Registro de auditoría con motivo de eliminación</p>
        <p>Notifica a módulos relacionados sobre la eliminación</p>
        <p>Ofrece opción de reactivación dentro de 30 días</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU066:</h2>
        <p>
          El diagrama CU066 describe el proceso de eliminación de un tercero por
          ID en el sistema. El administrador accede al listado de terceros y
          selecciona el tercero específico que desea eliminar. El sistema
          solicita una confirmación de eliminación para prevenir acciones
          accidentales y valida la ausencia de usuarios dependientes asociados
          al tercero. Una vez confirmada la eliminación y verificada la ausencia
          de dependencias, el sistema procede a eliminar el tercero de la base
          de datos. Posteriormente, actualiza automáticamente la lista de
          terceros para reflejar el cambio, eliminando el tercero de la
          visualización y asegurando que la información mostrada esté siempre
          actualizada y consistente con los registros del sistema.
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
export default RF66;
