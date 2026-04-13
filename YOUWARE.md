# Portal Digital Estudiantil - Documentación del Proyecto

## Descripción del Proyecto

Portal digital para estudiantes que les permite escanear y subir trabajos de todas sus materias. Cada materia tiene un código QR único para visualizar los trabajos subidos.

## Materias Incluidas

1. Inglés IV
2. Conciencia Histórica I
3. Reacciones Químicas
4. Ciencias Sociales III
5. Temas Selectos de Matemáticas I
6. Taller de Cultura Digital
7. Espacio y Sociedad
8. Pensamiento Literario
9. Formación Socioemocional IV
10. Comunidades Virtuales
11. Mantenimiento de Computo

## Características

- **Diseño Digital Creativo**: Interfaz moderna con efectos de partículas flotantes, gradientes animados y efectos de brillo
- **Códigos QR**: Cada materia tiene un código QR único que muestra los trabajos subidos
- **Subir Trabajos**: Modal con funcionalidad de arrastrar y soltar archivos
- **Animaciones**: Transiciones suaves y efectos interactivos con Framer Motion
- **Responsive**: Diseño adaptable a diferentes tamaños de pantalla

## Tecnologías

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- react-qr-code

## Estructura del Proyecto

```
src/
├── App.tsx           # Componente principal con toda la lógica
├── index.css         # Estilos globales y animaciones personalizadas
└── main.tsx          # Punto de entrada
```

## Cómo Usar

1. **Ver QR de una materia**: Haz clic en el botón de escáner (icono de Scan) en la tarjeta de la materia
2. **Subir un trabajo**: Haz clic en el botón de más (+) en la tarjeta de la materia
3. **Arrastrar archivos**: Arrastra archivos PDF, DOC, JPG o PNG al área de subida

## Estado de Desarrollo

- ✅ Portal básico funcional
- ✅ Códigos QR por materia
- ✅ Modal de subida de archivos
- ✅ Diseño creativo digital implementado

---