# Calculadora de IVA y Propinas Interactiva

Este es un script de consola desarrollado en **JavaScript (Node.js)** que permite calcular de forma rápida y sencilla el desglose de una compra, aplicando un impuesto de IVA fijo y mostrando diferentes opciones de propina basadas en el valor neto.

## 🚀 Características

* **Entrada de datos dinámica:** Permite al usuario ingresar el valor de la compra directamente desde la terminal.
* **Cálculo de IVA:** Aplica un valor constante del **15%** de IVA sobre el subtotal.
* **Opciones de Propina:** Calcula automáticamente tres escenarios comunes de propina (**10%, 15% y 20%**) basados en el valor base, mostrando el total final para cada opción.
* **Validación de datos:** Controla que el valor ingresado sea un número válido y mayor a cero.

## 🛠️ Prerrequisitos

Para ejecutar este script, necesitas tener instalado en tu equipo:

1.  [Node.js](https://nodejs.org/) (versión LTS recomendada).
2.  El gestor de paquetes `npm` (se instala automáticamente junto con Node.js).

## 📦 Instalación

1. Descarga o copia el archivo `calculadoragem.js` en una carpeta de tu preferencia.
2. Abre la terminal o consola de comandos posicionándote en esa carpeta.
3. Instala la dependencia necesaria para la lectura de datos por consola ejecutando:

```bash
npm install prompt-sync