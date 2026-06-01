import { agregarProducto, eliminarProducto, vaciarCarrito } from "./carrito.js";

const arrayProductos = [{ nombre: "Papa", precio: 123 }];

const programa = () => {
  let opcion = prompt(
    "Elige una opcion:\n1. Agregar producto.\n2. Eliminar producto.\n3. Vaciar carrito.\n4. Terminar",
  );

  while (opcion !== "4") {
    if (opcion === "1") {
      let nombre = prompt("Nombre del producto");
      let precio = parseInt(prompt("Precio del producto"));
      const producto = { nombre, precio };

      //usar la funcion del modulo carrito para agregar producto
      agregarProducto(producto, arrayProductos);
    } else if (opcion === "2") {
      let nombre = prompt("Nombre del producto a eliminar:").toLowerCase();

      //usamos la funcion de nuestro modulo carrito
      eliminarProducto(nombre, arrayProductos);
    } else if (opcion === "3") {
      //usamos la funcion de nuestro modulo carrito
      vaciarCarrito(arrayProductos);
    } else {
      alert("Opcion invalida");
    }

    //Antes del final del ciclo, vuelvo a pedir opcion, para actualizar la variable y poder salir o contunuar
    opcion = prompt(
      "Elige una opcion:\n1. Agregar producto.\n2. Eliminar producto.\n3. Vaciar carrito.\n4. Terminar",
    );
  }
};

programa();
console.log(arrayProductos);
