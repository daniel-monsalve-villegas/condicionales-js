function calcular() {
  const producto = document.getElementById("producto");
  const cantidad = document.getElementById("cantidad");
  const precio = document.getElementById("precio");
  const subtotal = document.getElementById("subtotal");
  const descuento = document.getElementById("descuento");
  const iva = document.getElementById("iva");
  const total = document.getElementById("total");

  if (producto.value === "") {
    alert("El nombre del producto es necesario");
    producto.style.borderColor = "red";
    producto.style.outline = "red";
  }

  if (cantidad.value === isNaN || cantidad.value === "" || cantidad.value === null || cantidad.value < 0) {
    alert("Cantidad inválida");
    cantidad.style.borderColor = "red";
    cantidad.style.outline = "red";
  } else {
    cantidad.style.borderColor = "gray";
    cantidad.style.outline = "none";
  }

  if (precio.value === isNaN || precio.value === "" || precio.value === null || precio.value < 0) {
    alert("Precio inválido");
    precio.style.borderColor = "red";
    precio.style.outline = "red";
  } else {
    precio.style.borderColor = "gray";
    precio.style.outline = "none";
  }

  const calcSubtotal = cantidad.value * precio.value;

  calcSubtotal == isNaN ? subtotal.value = 0 : subtotal.value = calcSubtotal;

  if (calcSubtotal >= 500000) {
    descuento.value = calcSubtotal * 0.30;
  } else if (calcSubtotal >= 300000) {
    descuento.value = calcSubtotal * 0.20;
  } else if (calcSubtotal >= 100000) {
    descuento.value = calcSubtotal * 0.10;
  } else {
    descuento.value = 0;
  }

  if (producto.value === "huevo" || producto.value === "leche" || producto.value === "pan" || producto.value === isNaN) {
    iva.value = 0;
  } else {
    iva.value = calcSubtotal * 0.19;
  }

  total.value = calcSubtotal - parseFloat(descuento.value) + parseFloat(iva.value);

  document.getElementById("mensaje").innerText = `El total a pagar por el producto ${producto.value} es de $${total.value}, contando con un descuento de $${descuento.value} y un iva de $${iva.value}`
}
