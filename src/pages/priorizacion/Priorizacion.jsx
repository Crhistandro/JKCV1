import React from "react";
import "./Diagramas.css";
import imagen from "../../assets/diagramas_priorizacion/1.jpeg";
function Priorizacion() {
  return (
    <div class="padre">
      <header class="header">
        <h1>DIAGRAMA DE PRIORIZACION</h1>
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

export default Priorizacion;
