import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/43.png";
import imagen_dos from "../../../assets/estructura_casos_usos/43.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/43.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF43() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-43</h2>
        <p>El sistema debe permitir crear una nueva bodega.</p>
        <br></br>
        <h2>Historia de usuario 43: Crear una nueva bodega</h2>
        <p>
          Como administrador, quiero crear una nueva bodega, para registrar
          nuevos espacios de almacenamiento.{" "}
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
        <h2>Crear nueva bodega:</h2>
        <p>Nombre y ubicación física deben ser únicos en el sistema</p>
        <p>Capacidad debe ser valor numérico mayor a cero</p>
        <p>Estado por defecto "Activa" para uso inmediato</p>
        <p>Código único generado automáticamente para identificación</p>
        <p>Datos de contacto del responsable son obligatorios</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU0:</h2>
        <p>
          El diagrama CU043 describe el proceso de creación de una nueva bodega
          en el sistema. El administrador accede al módulo de gestión de bodegas
          y completa el formulario con la información básica requerida,
          incluyendo el nombre y ubicación de la nueva bodega. Adicionalmente,
          define parámetros específicos como la capacidad máxima y el estado
          inicial de la bodega. Una vez completado el formulario, el
          administrador lo envía y el sistema ejecuta la función crearBodega()
          para registrar la nueva bodega en la base de datos. Tras la creación
          exitosa, el sistema actualiza automáticamente la lista de bodegas para
          incluir la nueva entrada, garantizando que esté disponible
          inmediatamente para su uso en la gestión de inventario y
          almacenamiento.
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
export default RF43;
