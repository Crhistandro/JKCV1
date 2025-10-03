import React from "react";
import "./Diagramas.css";
import imagen from "../../assets/diagramas_er/1.png";
function ER() {
  return (
    <div class="padre">
      <header class="header">
        <h1>DIAGRAMA DE ER</h1>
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

export default ER;
