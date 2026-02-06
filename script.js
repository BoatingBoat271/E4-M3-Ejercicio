// Pido el nombre y lo guardo
const nombre = prompt("Ingresa tu nombre:");
// Pido el apellido y lo guardo
const apellido = prompt("Ingresa tu apellido:");

// Saco la inicial y las 3 letras del apellido en minusculas
const inicial = (nombre || "").charAt(0).toLowerCase();
const parteApellido = (apellido || "").slice(0, 3).toLowerCase();

// Genero un numero aleatorio de dos digitos
const numero = Math.floor(Math.random() * 90) + 10;

// Armo el usuario final
const usuario = inicial + parteApellido + numero;

// Muestro el resultado en consola
console.log("Tu nuevo nombre de usuario es: " + usuario);
