// ====================================
// APRENDE JAVASCRIPT - Conceptos Básicos
// ====================================

// 1. Variables
console.log("=== Variables ===");
let nombre = "Juan";
const edad = 25;
var ciudad = "Madrid";

console.log(nombre);
console.log(edad);
console.log(ciudad);

// 2. Tipos de datos
console.log("\n=== Tipos de Datos ===");
let numero = 42;
let texto = "Hola";
let booleano = true;
let nulo = null;
let indefinido = undefined;

console.log(typeof numero);      // "number"
console.log(typeof texto);       // "string"
console.log(typeof booleano);    // "boolean"

// 3. Operaciones matemáticas
console.log("\n=== Operaciones Matemáticas ===");
let suma = 10 + 5;
let resta = 10 - 5;
let multiplicacion = 10 * 5;
let division = 10 / 5;

console.log("Suma:", suma);
console.log("Resta:", resta);
console.log("Multiplicación:", multiplicacion);
console.log("División:", division);

// 4. Arrays
console.log("\n=== Arrays ===");
let frutas = ["manzana", "banana", "naranja"];
console.log(frutas);
console.log(frutas[0]);  // Acceder al primer elemento
frutas.push("uva");      // Agregar elemento
console.log(frutas);

// 5. Objetos
console.log("\n=== Objetos ===");
let persona = {
  nombre: "Ana",
  edad: 30,
  profesion: "Ingeniera"
};

console.log(persona);
console.log(persona.nombre);
console.log(persona["edad"]);

// 6. Funciones
console.log("\n=== Funciones ===");
function saludar(nombre) {
  return "¡Hola, " + nombre + "!";
}

console.log(saludar("Carlos"));

// Función flecha (arrow function)
const sumar = (a, b) => a + b;
console.log("Suma con arrow function:", sumar(5, 3));

// 7. Condicionales
console.log("\n=== Condicionales ===");
let numero1 = 15;

if (numero1 > 10) {
  console.log("El número es mayor que 10");
} else if (numero1 === 10) {
  console.log("El número es igual a 10");
} else {
  console.log("El número es menor que 10");
}

// 8. Bucles
console.log("\n=== Bucles ===");

// Bucle for
console.log("Bucle for:");
for (let i = 0; i < 5; i++) {
  console.log("Iteración " + i);
}

// Bucle while
console.log("\nBucle while:");
let contador = 0;
while (contador < 3) {
  console.log("Contador: " + contador);
  contador++;
}

// forEach
console.log("\nforEach:");
frutas.forEach((fruta, indice) => {
  console.log(indice + ": " + fruta);
});

// 9. Métodos de strings
console.log("\n=== Métodos de Strings ===");
let cadena = "JavaScript";
console.log(cadena.length);
console.log(cadena.toUpperCase());
console.log(cadena.toLowerCase());
console.log(cadena.includes("Script"));
console.log(cadena.substring(0, 4));

// 10. Template literals
console.log("\n=== Template Literals ===");
let nombre2 = "Laura";
let edad2 = 28;
console.log(`Hola, soy ${nombre2} y tengo ${edad2} años`);

console.log("\n✅ ¡Archivo listo para aprender JavaScript!");
