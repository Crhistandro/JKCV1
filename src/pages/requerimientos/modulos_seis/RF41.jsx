import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/41.png";
import imagen_dos from "../../../assets/estructura_casos_usos/41.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/41.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF41() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-41</h2>
        <p>El sistema debe permitir listar todas las bodegas.</p>
        <br></br>
        <h2>Historia de usuario 41: Listar todas las bodegas</h2>
        <p>
          Como usuario del sistema, quiero listar todas las bodegas, para
          visualizar los espacios de almacenamiento disponibles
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
        <h2>Listar todas las bodegas:</h2>
        <p>Retorna bodegas activas con información de capacidad</p>
        <p>Información de uso: espacio utilizado y disponible en m³</p>
        <p>Cantidad de productos activos en cada bodega</p>
        <p>Filtros por ubicación geográfica y tipo de bodega</p>
        <p>Datos de contacto del responsable de cada bodega</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU041:</h2>
        <p>
          El diagrama CU041 describe el proceso de listado de todas las bodegas
          registradas en el sistema. El usuario del sistema accede al módulo de
          gestión de bodegas, lo que activa la carga automática de todas las
          bodegas desde la base de datos. El sistema muestra las bodegas en una
          tabla estructurada que incluye información detallada como capacidad,
          ubicación física y estado actual de cada bodega. El sistema
          proporciona opciones de edición y eliminación para cada bodega
          listada, permitiendo al usuario gestionar la configuración del
          inventario. Además, mantiene los datos actualizados en tiempo real,
          garantizando que cualquier cambio en las bodegas se refleje
          inmediatamente en la interfaz, asegurando la consistencia de la
          información mostrada para una gestión eficiente del almacenamiento.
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
export default RF41;
