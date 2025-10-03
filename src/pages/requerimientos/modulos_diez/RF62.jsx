import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/62.png";
import imagen_dos from "../../../assets/estructura_casos_usos/62.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/62.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF62() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de Terceros</h1>
        <h2>Requerimiento RF-62</h2>
        <p>El sistema debe permitir listar todos los terceros.</p>
        <br></br>
        <h2>Historia de usuario 62: Listar todos los terceros</h2>
        <p>
          Como usuario del sistema, quiero listar todos los terceros, para
          visualizar las entidades externas registradas.{" "}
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
        <h2>Listar todos los terceros:</h2>
        <p>Lista paginada de terceros activos con 25 items por página</p>
        <p>Filtros por tipo de tercero, estado y fecha de creación</p>
        <p>Información básica de contacto: nombre, email, teléfono</p>
        <p>Ordenamiento configurable por nombre, fecha o tipo</p>
        <p>Opciones de exportación a Excel y PDF</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU062:</h2>
        <p>
          El diagrama CU062 describe el proceso de listado de todos los terceros
          registrados en el sistema. El usuario accede al módulo de gestión de
          terceros, lo que activa la carga automática de todos los terceros
          desde la base de datos. El sistema muestra los terceros en una tabla
          estructurada que incluye información completa como datos personales,
          información de contacto y clasificación de cada tercero. El sistema
          proporciona opciones de filtrado y búsqueda avanzadas que permiten al
          usuario refinar los resultados según criterios específicos. Además,
          mantiene los datos sincronizados en tiempo real, garantizando que
          cualquier cambio en la información de los terceros se refleje
          inmediatamente en la visualización, asegurando que la información
          mostrada esté siempre actualizada y sea precisa para la gestión de
          relaciones con terceros.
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
export default RF62;
