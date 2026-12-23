# Diana Arquitecta · Configurador de cocinas

Asistente de siete pasos en la ruta raíz. Usa Next.js App Router, TypeScript, Tailwind CSS, Lucide y Manrope local. Probado con Node 24. Ejecutar `npm ci` y `npm run dev`. No requiere variables de entorno ni servicios externos.

## Estructura

- `app/model.ts` define Kitchen, catálogos, valores iniciales, rangos y resumen. Las medidas son largo, ancho y altura en cm enteros. Los mínimos por forma son orientativos y requieren revisión profesional. No garantizan viabilidad constructiva.
- `app/page.tsx` controla navegación y selección. Guarda paso y cocina en localStorage bajo diana.kitchen.v1. Cambiar la versión al introducir cambios incompatibles. Reiniciar restaura los valores sugeridos.
- `app/Preview.tsx` proyecta módulos en SVG desde Kitchen. La imagen es ilustrativa. Los accesorios de referencia no implican contratación. Al desconocer medidas se muestran proporciones iniciales. Sin forma definida se dibuja el ambiente vacío. El futuro visor Three.js podrá consumir el mismo objeto.
- `app/style.css` centraliza paleta y estilos. La marca provisional está en la cabecera de page.tsx.

## Integraciones futuras

El motor de presupuesto podrá recibir Kitchen, resolver materiales y extras contra un catálogo de costos y devolver partidas y total en guaraníes (PYG). Resolver primero medidas pendientes y opciones de asesoramiento. Mantener contacto, fotos y solicitud separados de Kitchen en una futura integración con Supabase. Este bloque no calcula precios ni envía datos.

## Validación

Ejecutar `npm run typecheck`, `npm run lint`, `npm run build` y `npm start`. En Chromium comprobar los siete pasos, medidas inválidas, actualización del dibujo, resumen, recarga, retroceso y reinicio. Revisar consola y anchos 360, 390, 430, 768, 1280, 1440 y 1920 px.

## Interfaz del bloque 2

- Las tarjetas y la proyección isométrica comparten los patrones SVG originales de `app/Surface.tsx`. Las muestras son provisionales. La textura se combina con el color elegido en los frentes inferiores y la mesada. Los muebles altos conservan la madera de referencia.
- Para sumar otra vista, consumir el mismo objeto Kitchen que recibe Preview. Los nombres internos y los valores de almacenamiento de la versión anterior siguen vigentes. La interfaz usa «Mesada» para el campo top.
- En celulares de al menos 600 px de alto, las opciones se desplazan dentro del panel entre la vista y la navegación inferior. En ventanas más bajas se desplaza la página completa. En anchos menores a 1120 px se leen las tres medidas bajo el dibujo en lugar de cotas diagonales.
- El resumen permite volver a cada etapa. El presupuesto queda sin importe y la solicitud de asesoramiento permanece deshabilitada hasta disponer de una integración real.
