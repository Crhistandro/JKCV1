import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/67.png";
import imagen_dos from "../../../assets/estructura_casos_usos/67.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/67.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF67() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-67</h2>
        <p>El sistema debe permitir la configuración del DbContext.</p>
        <br></br>
        <h2>Historia de usuario 67: Configuración del DbContex</h2>
        <p>
          Como desarrollador, quiero configurar el DbContext, para establecer la
          conexión y configuración de la base de datos.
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
        <h2> Configuración del DbContext:</h2>
        <p>Cadena de conexión configurable por ambiente (dev/qa/prod)</p>
        <p>Pool de conexiones para mejorar performance en cargas altas</p>
        <p>Timeout de comandos configurable para operaciones largas</p>
        <p>Soporte para transacciones distribuidas y concurrencia</p>
        <p>Configuración de reintentos para fallos temporales</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU067:</h2>
        <p>
          El diagrama CU067 describe el proceso de configuración del DbContext
          en el sistema de persistencia. El desarrollador inicia configurando la
          cadena de conexión en el backend y define el DbContext con todas las
          entidades del sistema. Posteriormente, establece las configuraciones
          de mapeo necesarias para relacionar las entidades con las tablas de la
          base de datos. El proceso continúa con la configuración de opciones de
          conexión específicas y la validación de conectividad con la base de
          datos para asegurar que la configuración sea correcta. Una vez
          verificada la conexión, se aplican las migraciones necesarias para
          sincronizar el esquema de la base de datos. Finalmente, el sistema
          confirma que la configuración del DbContext ha sido exitosa, dejando
          el sistema de persistencia listo para operar.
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
export default RF67;
