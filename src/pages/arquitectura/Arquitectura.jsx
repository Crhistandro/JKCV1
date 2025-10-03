import React from "react";
import "./Diagramas.css";
import imagen from "../../assets/diagramas_arquitectura/1.jpeg";
function Arquitectura() {
  return (
    <div class="padre">
      <header class="header">
        <h1>DIAGRAMA DE ARQUITECTURA</h1>
      </header>
      <article class="article">
        <img src={imagen} alt="imagenes" />
      </article>
      {/* <aside class="aside izquierda">Izquierda</aside>
      <aside class="aside derecha">Derecha</aside>
      <footer class="footer">Footer</footer> */}
    </div>
  );
}

export default Arquitectura;
