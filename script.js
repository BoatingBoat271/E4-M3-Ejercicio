// Pido el nombre y lo guardo
var nombre = prompt("Ingresa tu nombre:");
// Pido el apellido y lo guardo
var apellido = prompt("Ingresa tu apellido:");

// Saco la inicial y las 3 letras del apellido en minusculas
var inicial = (nombre || "").charAt(0).toLowerCase();
var parteApellido = (apellido || "").slice(0, 3).toLowerCase();

// Genero un numero aleatorio de dos digitos
var numero = Math.floor(Math.random() * 90) + 10;

// Armo el usuario final
var usuario = inicial + parteApellido + numero;

// Muestro el resultado en consola
console.log("Tu nuevo nombre de usuario es: " + usuario);
