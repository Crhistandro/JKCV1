import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/69.png";
import imagen_dos from "../../../assets/estructura_casos_usos/69.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/69.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF69() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-69</h2>
        <p>
          El sistema debe implementar el patrón Repository en la gestión de
          productos.
        </p>
        <br></br>
        <h2>
          Historia de usuario 69: Implementar el patrón Repository en la gestión
          de productos
        </h2>
        <p>
          Como desarrollador, quiero implementar el patrón Repository en la
          gestión de productos, para separar la lógica de acceso a datos.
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
        <h2>Patrón Repository en gestión de productos:</h2>
        <p>Abstracción completa sobre Entity Framework Core</p>
        <p>Operaciones CRUD estandarizadas para todas las entidades</p>
        <p>Implementación del patrón Unit of Work para transacciones</p>
        <p>Fácil testing y mocking para pruebas unitarias</p>
        <p>Separación clara entre lógica de negocio y acceso a datos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU069:</h2>
        <p>
          El diagrama CU069 describe el proceso de implementación del patrón
          Repository en la gestión de productos. El desarrollador define
          inicialmente la interfaz IProductoRepository que establece los
          contratos para las operaciones de acceso a datos. Posteriormente,
          implementa la clase ProductoRepository que encapsula todas las
          operaciones de acceso a datos relacionadas con productos. Se
          implementan métodos CRUD específicos para las operaciones de crear,
          leer, actualizar y eliminar productos, incluyendo el manejo adecuado
          de transacciones y excepciones. El repositorio se registra en el
          sistema de inyección de dependencias para facilitar su uso en otras
          capas de la aplicación. Finalmente, se valida el funcionamiento
          correcto del patrón Repository, asegurando que la separación entre la
          lógica de negocio y el acceso a datos se mantenga de manera efectiva.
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
export default RF69;
