import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/49.png";
import imagen_dos from "../../../assets/estructura_casos_usos/49.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/49.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF49() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de bodegas</h1>
        <h2>Requerimiento RF-49</h2>
        <p>El sistema debe permitir registrar una nueva categoría.</p>
        <br></br>
        <h2>Historia de usuario 49: Registrar una nueva categoría</h2>
        <p>
          Como administrador, quiero registrar una nueva categoría, para crear
          nuevas clasificaciones de productos.{" "}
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
        <h2>Registrar nueva categoría:</h2>
        <p>Nombre debe ser único dentro del mismo nivel jerárquico</p>
        <p>Categoría padre debe existir si se especifica relación</p>
        <p>Estado por defecto "Activa" para uso inmediato</p>
        <p>Ruta jerárquica automática basada en ancestros</p>
        <p>Imagen o ícono opcional para representación visual</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU049:</h2>
        <p>
          El diagrama CU049 describe el proceso de registro de una nueva
          categoría de productos en el sistema. El administrador accede al
          módulo de gestión de categorías y completa el formulario con la
          información básica requerida, incluyendo el nombre y descripción de la
          nueva categoría. Adicionalmente, define el estado de la categoría
          (activo o inactivo) según sea necesario. El sistema valida que todos
          los datos obligatorios estén completos antes de permitir el envío del
          formulario. Una vez validada la información, el administrador envía el
          formulario de registro y el sistema procede a registrar la nueva
          categoría en la base de datos. Finalmente, el sistema actualiza la
          lista de categorías disponibles para incluir la nueva entrada,
          garantizando que esté accesible inmediatamente para la clasificación
          de productos.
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
export default RF49;
