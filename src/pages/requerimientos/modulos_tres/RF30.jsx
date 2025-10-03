import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/30.png";
import imagen_dos from "../../../assets/estructura_casos_usos/30.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/30.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF30() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de seguridad y autenticación</h1>
        <h2>Requerimiento RF-30</h2>
        <p>
          El sistema debe permitir la autorización con JWT en la gestión de
          productos.
        </p>
        <br></br>
        <h2>
          Historia de usuario 30: Autorización con JWT en la gestión de
          productos
        </h2>
        <p>
          Como sistema, quiero autorizar con JWT en la gestión de productos,
          para asegurar que solo usuarios autenticados accedan al inventario.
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
        <h2>Autorización con JWT en gestión de productos:</h2>
        <p>Token JWT requerido en todos los endpoints de productos</p>
        <p>Valida expiración del token y firma criptográfica</p>
        <p>
          Verifica permisos específicos para cada operación (crear, leer, etc.)
        </p>
        <p>Claims del token determinan acceso a datos específicos</p>
        <p>Rechaza peticiones con tokens inválidos o expirados</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU030:</h2>
        <p>
          El diagrama CU030 corresponde al caso de uso Autorización con JWT en
          la gestión de productos. El proceso inicia cuando un cliente o
          servicio realiza una petición a la API de productos. El sistema de
          autorización intercepta la solicitud y extrae el token JWT incluido en
          la cabecera de la petición. Posteriormente, se realiza la validación
          del token, comprobando su firma digital y su fecha de expiración para
          garantizar que sea válido y no manipulado. Una vez validado, se
          extraen los permisos del usuario contenidos en el token. Con esta
          información, el sistema de autorización verifica el acceso al endpoint
          solicitado y determina si el usuario tiene permisos suficientes. Según
          el resultado, se permite o deniega el acceso. Si la autorización es
          exitosa, la petición continúa y la API de productos procesa la
          solicitud, ejecutando la operación requerida en la gestión de
          productos.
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
export default RF30;
