'use strict';

//Variables (Diccionario de datos)
const NOMBRE_NEGOCIO = "Tech Soldier";
const IVA = .21;

let nombreCliente = "Julian Alvarez", servicioSeleccionado = "Mantenimiento/Reparacion PC", cupon = "DESCUENTOPC", fechaTurno = "24/12", horaTurno = "12 hs";
let telefonoCliente = 1155552222, precioBase = 50000, cupos = 3, precioFinal, descuento = 0;
let turnoConfirmado = false;

console.log("------------------------");
console.log("Bienvenido a " + NOMBRE_NEGOCIO.toUpperCase());
console.log("Procesando solicitud para el cliente " + nombreCliente + "...");
console.log("------------------------\n\n");

//Regla de negocio 1:
console.log("------------------------");
if (cupos > 0) {
    turnoConfirmado = true;
    cupos--;
    console.log("EXITO!\nTurno Reservado. Cupos Restantes: " + cupos);
}
else { 
    console.log("LO SENTIMOS!\nNo hay cupos disponibles para el turno solicitado.");
}
console.log("------------------------\n\n");

//Regla de negocio 2:
if (turnoConfirmado) {

    console.log("------------------------");
    if (cupon === "DESCUENTOPC") {
        descuento = .2;
        console.log("'" + cupon + "' ES VALIDO!\nSe aplicará un descuento del 20%.");
    }
    else {
        console.log("NO SE APLICA DESCUENTO.\nEl cupon '" + cupon + "' no existe o no es valido...");
    }
    console.log("------------------------\n");

    precioFinal = precioBase - (precioBase * descuento) + (precioBase * IVA);

    console.log("\n------------------------");
    console.log("RESUMEN DE FACTURACION:");
    console.log("-Fecha del turno: " + fechaTurno + "\n-Hora del turno: " + horaTurno);
    console.log("-Cliente: " + nombreCliente + "\n-Telefono: " + telefonoCliente);
    console.log("-Servicio: " + servicioSeleccionado);
    console.log("-Precio Base: $" + precioBase);
    console.log("-Descuento: " + (descuento * 100) + "%");
    console.log("-IVA: " + (IVA * 100) + "%");
    console.log("-Precio Final: $" + precioFinal);
    console.log("------------------------\n\n");
}
else {
    console.log("------------------------");
    console.log("No se puede generar el resumen de facturación ya que el turno no fue confirmado.");
    console.log("------------------------\n\n");
}


