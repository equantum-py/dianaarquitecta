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

Ejecutar `npm run typecheck`, `npm run lint`, `npm run build` y `npm start`. En Chromium comprobar los siete pasos, medidas inválidas, actualización del dibujo, resumen, recarga, retroceso y reinicio. Revisar consola y anchos 360, 390, 768 y 1440 px.
