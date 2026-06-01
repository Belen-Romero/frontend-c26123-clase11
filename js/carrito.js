export const agregarProducto = (producto, arrayCarrito) => {
  //Metodo push para agregar elementos a los arrays
  arrayCarrito.push(producto);
  console.log("Producto agregado");
};

export const eliminarProducto = (nombreProducto, arrayCarrito) => {
  let indiceProducto = arrayCarrito.findIndex(
    (producto) => producto.nombre.toLowerCase() === nombreProducto,
  );

  if (indiceProducto !== -1) {
    arrayCarrito.splice(indiceProducto, 1);
    console.log("Producto eliminado");
  } else {
    console.log("Producto no encontrado");
  }
};

export const vaciarCarrito = (arrayCarrito) => {
  arrayCarrito.splice(0, arrayCarrito.length);
  //   arrayCarrito.length = 0;

  console.log("Vaciando el carrito");
};
