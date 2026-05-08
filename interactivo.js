//declaramos variables 
let nombre = prompt("¿Cómo te llamas?");
let edadEntrada = prompt("¿Qué edad tienes?");

//Declara una constante inmutable llamada edad
const edad = Number(edadEntrada);//Es una funcion constructora que convierte el argumento edadEntrada a un numero

// is Not a Number (no es un numero)
if (isNaN(edad)) {

    alert("Error: Por favor, ingresa una edad valida en números");
} else {
    

    if (edad < 18) {
        alert("Hola " + nombre + ", eres menor de edad. Sigue aprendiendo y disfrutando del código!");

    } else {
        alert("Hola " + nombre + ", eres mayor de edad. Prepárate para grandes oportunidades en el mundo de la programación!");
    }
}
