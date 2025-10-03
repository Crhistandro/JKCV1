import React from "react";
import "./Diagramas.css";
import imagen from "../../assets/diagramas_procesos/1.jpg";
function Procesos() {
  return (
    <div class="padre">
      <header class="header">
        <h1>DIAGRAMA DE PROCESOS</h1>
      </header>
      <article class="article">
        <p>
          <img src={imagen} alt="imagenes" />
        </p>
      </article>
      {/* <aside class="aside izquierda">Izquierda</aside>
      <aside class="aside derecha">Derecha</aside>
      <footer class="footer">Footer</footer> */}
    </div>
  );
}

export default Procesos;
