import React from "react";
import "./ModuloUno.css";
import imagen_uno from "../../../assets/diagramas_casos_usos/75.png";
import imagen_dos from "../../../assets/estructura_casos_usos/75.jpg";
import imagen_tres from "../../../assets/diagramas_actividades/75.png";
// import imagen_cuatro from "../../../assets/diagrama_er/1.png";
// import imagen_cinco from "../../../assets/diagramas_clases/1.png";

function RF75() {
  return (
    <div class="padre">
      <header class="header">
        <h1 calss="titulo">Módulo de arquitectura y persistencia</h1>
        <h2>Requerimiento RF-75</h2>
        <p>
          El sistema debe permitir la gestión de observaciones en productos.
        </p>
        <br></br>
        <h2>Historia de usuario 75: Gestión de observaciones en productos</h2>
        <p>
          Como administrador, quiero poder gestionar (crear, editar y eliminar)
          observaciones en los productos, para mantener un historial claro y
          actualizado sobre comentarios o detalles relevantes de cada producto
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
        <h2>Gestión de observaciones en productos:</h2>
        <p>Texto de observación obligatorio con longitud mínima/máxima</p>
        <p>Fecha y usuario se asignan automáticamente al crear</p>
        <p>Historial completo mantenido con todas las observaciones</p>
        <p>Búsqueda y filtrado por producto, fecha y usuario</p>
        <p>Observaciones visibles según permisos del usuario</p>
      </aside>
      <aside class="aside derecha">
        <h2>Descripción del Diagrama CU075:</h2>
        <p>
          El diagrama CU075 describe el proceso de gestión de observaciones en
          productos del sistema. El administrador accede al módulo de gestión de
          productos y selecciona un producto específico al cual desea agregar,
          editar o eliminar observaciones. Una vez realizada la operación sobre
          la observación, el sistema valida los datos ingresados para asegurar
          su integridad y cumplimiento con las reglas establecidas. Tras la
          validación exitosa, el sistema guarda los cambios en la base de datos
          y actualiza automáticamente el historial de observaciones del
          producto, manteniendo un registro completo de todas las anotaciones
          realizadas. Finalmente, el sistema muestra una confirmación de la
          operación al administrador, verificando que la gestión de
          observaciones se haya completado correctamente y esté disponible para
          su consulta futura.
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
export default RF75;
