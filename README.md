# ⚡ Conversor de Unidades

Aplicación web de conversión de medidas desarrollada con HTML, CSS y JavaScript puro (vanilla). Permite convertir entre diferentes unidades de **longitud**, **peso** y **temperatura** de forma instantánea, con validación en el frontend.

## 🌐 Demo

Abre `index.html` directamente en tu navegador — no requiere servidor ni instalaciones.

## ✨ Características

- **3 categorías de conversión:**
  - 📏 **Longitud** — metro, kilómetro, centímetro, milímetro, milla, yarda, pie, pulgada, milla náutica
  - ⚖️ **Peso** — kilogramo, gramo, miligramo, tonelada, libra, onza, stone
  - 🌡️ **Temperatura** — Celsius, Fahrenheit, Kelvin, Rankine
- **Conversión en tiempo real** al escribir
- **Validación de entradas:**
  - Detecta valores vacíos o no numéricos
  - Impide valores negativos en longitud y peso
  - Verifica el cero absoluto para temperaturas
- **Botón de intercambio** (⇅) para invertir unidades al instante
- **Conversiones rápidas** — tarjetas de referencia clicables
- **Diseño premium** — dark mode, glassmorphism, animaciones suaves, responsive

## 🗂️ Estructura del proyecto

```
conversor/
├── index.html   # Estructura principal de la app
├── style.css    # Estilos y diseño visual
├── app.js       # Lógica de conversión y validación
└── README.md    # Este archivo
```

## 🚀 Cómo usar

1. Clona el repositorio:
   ```bash
   git clone https://github.com/PARMXV/Conversor-de-unidades.git
   ```
2. Abre `index.html` en tu navegador preferido.
3. Selecciona la categoría, escribe el valor y elige las unidades.

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica y accesibilidad |
| CSS3 | Diseño responsive, animaciones, glassmorphism |
| JavaScript (ES6+) | Lógica de conversión y validación |
| Google Fonts (Inter) | Tipografía moderna |

## 📐 Fórmulas de temperatura

| Conversión | Fórmula |
|---|---|
| °C → °F | `(°C × 9/5) + 32` |
| °C → K  | `°C + 273.15` |
| °F → °C | `(°F − 32) × 5/9` |
| K → °C  | `K − 273.15` |

---

Desarrollado para **Programación Web** · 10° Semestre
