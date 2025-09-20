document.getElementById("formTabla").addEventListener("submit", function(event) {
  event.preventDefault(); // Evita recargar la página

  let numero = parseInt(document.getElementById("numero").value);
  let resultadoDiv = document.getElementById("resultado");
  resultadoDiv.innerHTML = ""; // Limpiar resultados anteriores

  // Validar el número
  if (numero < 1 || numero > 10 || isNaN(numero)) {
    resultadoDiv.innerHTML = "<p class='error'>❌ Error: Ingrese un número válido entre 1 y 10.</p>";
  } else {
    let suma = 0;
    let salida = `<h2>Tabla de multiplicar del ${numero}</h2><ul>`;

    // Generar tabla con ciclo for
    for (let i = 1; i <= 10; i++) {
      let producto = numero * i;
      salida += `<li>${numero} x ${i} = ${producto}</li>`;
      suma += producto;
    }

    salida += `</ul><p class='total'>✅ La suma total es: <strong>${suma}</strong></p>`;
    resultadoDiv.innerHTML = salida;
  }
});
