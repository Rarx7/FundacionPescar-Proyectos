// Datos simulados del socio que intenta entrar
let nombreSocio = "Martín";
let cuotaAlDia = true;
let credencialActiva = true;

// Entra solo si la cuota está paga Y la credencial sigue activa
if (cuotaAlDia && credencialActiva) {
  console.log("Acceso Permitido. ¡Bienvenido/a " + nombreSocio + "!");
} else {
  console.log("Acceso Denegado. Por favor pase por recepción para regularizar su estado.");
}
