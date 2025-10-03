import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/64.png";
import imagen_dos from "../../../assets/estructura_casos_usos/64.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/64.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF64() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de Terceros</h1>
        <h2>Requerimiento RF-64</h2>
        <p>El sistema debe permitir registrar un nuevo tercero.</p>
        <br></br>
        <h2>Historia de usuario 64: Registrar un nuevo tercero</h2>
        <p>
          Como administrador, quiero registrar un nuevo tercero, para crear
          nuevas entidades externas en el sistema.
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
        <h2>Registrar nuevo tercero:</h2>
        <p>Identificación única (NIT, RUT, etc.) según tipo de persona</p>
        <p>Tipo de tercero y datos básicos de contacto obligatorios</p>
        <p>Estado por defecto "Activo" para operaciones inmediatas</p>
        <p>Valida formato de identificación según regulaciones locales</p>
        <p>Notifica al tercero via email sobre su registro</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU064:</h2>
        <p>
          El diagrama CU064 describe el proceso de registro de un nuevo tercero
          en el sistema. El administrador accede al módulo de gestión de
          terceros y completa la información personal del tercero, incluyendo la
          selección del tipo de documento, tipo de tercero y tipo de persona
          correspondientes. El sistema valida que todos los datos obligatorios
          estén completos antes de permitir el envío del formulario. Una vez
          validada la información, el administrador envía el formulario de
          registro y el sistema procede a registrar el nuevo tercero en la base
          de datos. Finalmente, el sistema actualiza la lista de terceros
          disponibles para incluir la nueva entrada, garantizando que esté
          accesible inmediatamente para su uso en las operaciones y
          transacciones del sistema.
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
export default RF64;
