# Ejercicios de Fundamentos en JavaScript

Este repositorio contiene una colección de scripts de JavaScript diseñados para practicar y demostrar conceptos fundamentales del lenguaje, tales como el manejo de arreglos (arrays), objetos, funciones, ciclos y métodos modernos de iteración.

## Propósito General
El objetivo de este código es servir como guía de aprendizaje para entender cómo manipular datos en JavaScript, aplicar lógica matemática (como la serie de Fibonacci) y estructurar funciones reutilizables.

---

## Estructura del Proyecto y Explicación de Archivos

A continuación se detalla qué realiza cada archivo paso a paso:

### 1. `arrays_objetos.js` (Manejo de Arreglos y Objetos)
Explora la creación y combinación de estructuras de datos complejas.
*   **Paso 1:** Define arreglos de objetos (`frutas` y `verduras`).
*   **Paso 2:** Utiliza el **operador spread (`...`)** para combinar múltiples arreglos y objetos individuales en uno solo llamado `alimentos`.
*   **Paso 3:** Muestra el uso de `.push()` para agregar un nuevo elemento al final del arreglo.

### 2. `map_met.js` (Método Map)
Demuestra cómo transformar datos en un arreglo.
*   **Paso 1:** Define un arreglo de productos.
*   **Paso 2:** Crea un nuevo arreglo `conNumero` recorriendo el original con `.map()`, agregando el índice y un texto personalizado a cada elemento.

### 3. `filter.js` (Método Filter)
Muestra cómo extraer elementos específicos basados en una condición.
*   **Paso 1:** Define una lista de alimentos con propiedades como color y peso.
*   **Paso 2:** Utiliza `.filter()` para crear un nuevo arreglo que solo contenga las frutas cuyo color sea "Verde".

### 4. `fibonacci.js` y `fibonacci_arreglos.js` (Lógica Matemática)
Implementan la famosa sucesión de Fibonacci.
*   **En `fibonacci.js`:** Usa variables temporales y un ciclo `for` para calcular los términos y guardarlos en una lista.
*   **En `fibonacci_arreglos.js`:** Incluye una interfaz interactiva en consola usando `readline` para que el usuario pueda decidir si desea ver la serie generada.

### 5. `objetos.js` (Simulación de una Calculadora)
Muestra cómo usar objetos para agrupar datos y funciones (métodos).
*   **Paso 1:** Crea un objeto `calculadora` con propiedades (`marca`, `modelo`) y métodos (`sumar`, `restar`, etc.).
*   **Paso 2:** Los métodos actualizan una propiedad interna llamada `resultadoPantalla` y devuelven el valor.
*   **Paso 3:** Se realizan operaciones encadenadas usando los resultados previos.

### 6. `funciones.js` (Modularidad)
Define funciones básicas y complejas para reutilizar código.
*   **Paso 1:** Define funciones para operaciones aritméticas (`suma`, `resta`, `multiplicacion`).
*   **Paso 2:** Define una función especializada para generar la serie de Fibonacci hasta `n` términos.
*   **Paso 3:** Invoca las funciones con diferentes argumentos y muestra los resultados.

### 7. `ciclos_arreglos.js` y `serie.js` (Manipulación Lógica)
Practica la iteración con condiciones.
*   **Ciclos:** Recorre arreglos numéricos y modifica sus valores dependiendo de si son pares o impares (multiplicando por 2 o restando 1).

### 8. `funciones2.js` (Diferencia entre métodos)
Compara el uso de `.forEach()` frente a otros métodos.
*   Explica visualmente que `.forEach()` se usa para ejecutar acciones (side effects) pero devuelve `undefined`.

---

## Cómo ejecutar los scripts

Para ejecutar cualquiera de estos archivos, asegúrate de tener instalado [Node.js](https://nodejs.org/) en tu sistema. Luego, sigue estos pasos:

1.  Abre una terminal en la carpeta del proyecto.
2.  Ejecuta el comando `node` seguido del nombre del archivo que desees probar. Por ejemplo:
    ```bash
    node arrays_objetos.js
    ```
3.  Para los scripts interactivos (como `fibonacci_arreglos.js`), sigue las instrucciones que aparecerán en la consola.

---

## Conceptos Clave Implementados
*   **Spread Operator (`...`):** Para clonar y combinar arreglos/objetos.
*   **Métodos de Arreglos:** `map`, `filter`, `forEach`, `push`.
*   **Objetos Literales:** Definición de propiedades y métodos.
*   **Lógica de Control:** Ciclos `for`, condiciones `if/else`, y operadores aritméticos/lógicos.
*   **Asincronía básica:** Uso de `Promises` y `async/await` en la interfaz de consola.
