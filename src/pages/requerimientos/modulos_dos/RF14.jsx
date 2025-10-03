import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/14.png";
import imagen_dos from "../../../assets/estructura_casos_usos/14.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/14.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF14() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de gestión de usuarios </h1>
        <h2>Requerimiento RF-14</h2>
        <p>El sistema debe permitir listar todos los usuarios.</p>
        <br></br>
        <h2>Historia de usuario 14: Listar todos los usuarios</h2>
        <p>
          Como administrador, quiero listar todos los usuarios, para visualizar
          el personal con acceso al sistema.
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
        <h2>Listar todos los usuarios:</h2>
        <p>
          Lista paginada muestra 15 usuarios por página con controles de
          navegación
        </p>
        <p>Excluye contraseñas, tokens y información sensible de la list</p>
        <p>
          Filtros activos por rol, estado (activo/inactivo) y fecha de creación
        </p>
        <p>
          Cada usuario muestra: nombre, email, rol, estado y última conexión
        </p>
        <p>Opción de exportar lista completa a Excel con datos básicos</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU014:</h2>
        <p>
          El diagrama CU014 describe el proceso de listado de todos los usuarios
          registrados en el sistema. El administrador accede al módulo de
          gestión de usuarios, lo que activa la carga automática de todos los
          usuarios desde la base de datos. El sistema muestra la información
          completa de cada usuario en una tabla que incluye datos personales,
          roles asignados y estado actual de la cuenta. El sistema proporciona
          opciones de filtrado y búsqueda avanzadas que permiten al
          administrador refinar los resultados según criterios específicos.
          Además, mantiene una sincronización en tiempo real que garantiza que
          cualquier cambio en los datos de los usuarios se refleje
          inmediatamente en la visualización, asegurando que la información
          mostrada esté siempre actualizada y sea precisa para la gestión
          administrativa.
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
export default RF14;
