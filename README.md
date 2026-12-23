# Diana Arquitecta · Home V2 y configurador

Sitio institucional con un configurador de cocinas de siete pasos en `/configurador`. Usa Next.js App Router, TypeScript, Tailwind CSS, Lucide y Manrope local. Probado con Node 24. Ejecutar `npm ci` y `npm run dev`. No requiere variables de entorno ni servicios externos.

## Navegación y recursos

| Ruta | Contenido |
| --- | --- |
| / | Home V2 con cinco secciones |
| /sobre-mi | Presentación provisional del estudio |
| /servicios | Servicios propuestos y descripción |
| /proyectos | Inspiración arquitectónica ilustrativa |
| /contacto | Disponibilidad de los canales de asesoramiento |
| /configurador | Asistente, vista 2D y presupuesto demostrativo |

- `app/(site)` comparte cabecera, menú, pie y secciones. Navigation y Gallery gestionan el menú móvil y el carrusel. Las reglas de site.css se limitan a .institution y las del asistente a .configurator. Manrope se sirve localmente.
- `app/seo.ts` centraliza rutas, dominio canónico, títulos, descripciones y Open Graph. Revisar el dominio si cambia producción. Sitemap y robots se generan desde `app/sitemap.ts` y `app/robots.ts`.
- En `public/images` se guardan las capturas reales configurador.png (1440 px) y cocina.png (panel de vista previa en 390 px). Actualizarlas cuando cambie el asistente. Fotografías de referencia bajo [licencia Unsplash](https://unsplash.com/license): [fachada](https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3), [estudio](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d), [paisaje](https://images.unsplash.com/photo-1600607688969-a5bfcd646154) y [estructura](https://images.unsplash.com/photo-1497366754035-f200968a6e72).
- Antes de identificar obras propias, sustituir las referencias de Gallery por fotografías autorizadas y textos confirmados. Diana debe validar presentación, servicios, datos profesionales, canales de contacto, redes y textos legales. Los canales de contacto siguen deshabilitados.
- Comprobar las seis rutas, enlaces al configurador, menú móvil y carrusel. Verificar la persistencia al regresar del sitio al asistente en el mismo navegador y dominio.

## Estructura del configurador

- `app/model.ts` define Kitchen, catálogos, valores iniciales, rangos y resumen. Las medidas son largo, ancho y altura en cm enteros. Los mínimos por forma son orientativos y requieren revisión profesional. No garantizan viabilidad constructiva.
- `app/Configurator.tsx` controla navegación y selección. Guarda paso y cocina en localStorage bajo diana.kitchen.v1. Cambiar la versión al introducir cambios incompatibles. Reiniciar restaura los valores sugeridos.
- `app/Preview.tsx` proyecta módulos en SVG desde Kitchen. La imagen es ilustrativa. Los accesorios de referencia no implican contratación. Al desconocer medidas se muestran proporciones iniciales. Sin forma definida se dibuja el ambiente vacío. El futuro visor Three.js podrá consumir el mismo objeto.
- `app/style.css` centraliza paleta y estilos. La marca compartida está en `app/Brand.tsx`.

## Presupuesto orientativo en guaraníes

Todos los importes y factores son ficticios, sin validez comercial. El navegador recalcula con `estimate(kitchen, catalog)` de `app/budget.ts` en cada cambio. Al recargar se usan las tarifas vigentes en el código. `app/BudgetView.tsx` presenta el rango y el desglose. `ConsultationDraft` agrupa cocina, presupuesto y moneda para una integración futura. No hay envíos ni conexión a Supabase.

### Actualización de precios

1. Editar `app/prices.ts`. Cada precio tiene unidad, importe en PYG y estado. Los ayudantes demo, area, each y service crean valores demostrativos. Para confirmar un precio sustituir la entrada por un objeto con la misma unidad, el importe entero positivo aprobado y estado `confirmado`. Para retirarlo temporalmente usar `{unit:"m", amount:null, status:"pendiente"}` con la unidad correspondiente.
2. Mantener las claves de materiales y extras alineadas con `app/model.ts`. Revisar los multiplicadores positivos de color, tono y acabado, y los márgenes de incertidumbre (lower entre 0 y 1 sin incluir 1, upper no negativo). Hasta la validación comercial se conserva el aviso de demostración incluso si se confirma alguna partida.
3. Ejecutar las pruebas y revisar las configuraciones afectadas antes de publicar. No introducir precios en los componentes visuales.

### Fórmulas y supuestos de demostración

Las medidas iniciales son sugeridas. Se convierten los centímetros a metros. A es el largo, B el ancho, H la altura y D la profundidad nominal de 0,60 m. La longitud perimetral presupuestada sigue los tramos del SVG, sin sumar dos veces el fondo de las esquinas.

| Forma | Longitud inferior perimetral | Tramos para superiores y revestimiento | Extensión |
| --- | --- | --- | --- |
| Lineal | A | A | 0 |
| L | A + B − D | A + B − D | 0 |
| U | A + 2(B − D) | A + B − D | 0 |
| Paralela | 2A | A | 0 |
| Península | A + B − D | A + B − D | 0,49A |
| Isla | A | A | 0,46A |

- Al seleccionar columna o espacio integrado se reserva una sola columna de ancho D y se descuenta D de ambas longitudes de pared. El espacio integrado añade una adaptación, sin incluir aparatos. Las estructuras inferiores y la extensión se cobran en partidas separadas por metro, sin puertas, herrajes ni mesada. L es la suma de ambas longitudes inferiores netas, incluida la extensión. P es el tramo neto para superiores.
- La cota superior T es H para muebles al techo o el menor entre H y 2,25 m en los demás casos. El área superior S es P × (T − 1,49), o cero si no hay superiores. La tarifa de estructura superior se aplica por m² frontal. La columna se cobra por unidad.
- Frentes equivalentes = 0,78L + S + D × (T − 0,10) si hay columna, omitiendo el último término si no la hay. Se aplica la tarifa del material por m² y el factor de color. Mesada = L × D por tarifa del material, tono y acabado. Se usan superficies nominales sin vuelos ni descuentos por recortes.
- Aperturas = L dividido por D y redondeado hacia arriba, más P dividido por D redondeado hacia arriba si hay superiores, más una por columna. Se aproxima un sistema por módulo. LED = P metros bajo superiores, sujeto a evaluación si no los hay. Revestimiento = P × 0,56 m².
- Solo se cobran extras marcados. Una unidad de fregadero, grifería o kit organizador, un conjunto de electrodomésticos y un servicio por intervención seleccionada. Quien ya tiene aparatos deja esa opción sin marcar. El dibujo ilustrativo no añade costos.
- Cada importe es cantidad × tarifa × factores aplicables. Se redondean sus extremos al guaraní más próximo tras aplicar −15 % y +25 % por defecto. Se suman los extremos de cada partida para obtener el rango, sin aplicar el margen de nuevo. Las cantidades visibles se muestran con hasta tres decimales.
- Las tarifas pendientes, materiales por definir y conceptos sin geometría válida se enumeran fuera del cálculo. Sin forma o medidas solo se incluyen unidades y servicios independientes conocidos. Sin partidas calculables se indica evaluación profesional.

## Cierre del presupuesto

- La etapa 7 en `app/Final.tsx` reúne la vista 2D, el desglose, la edición, los servicios, la vista previa y la descarga. En `app/quote.ts`, Quote extiende ConsultationDraft con fecha local, referencia aleatoria y servicios profesionales. Se conserva la clave diana.kitchen.v1 y se añade project a los datos locales. Los diseños anteriores reciben una referencia al recuperarse. Cambiar opciones o servicios renueva la referencia. No hay archivo histórico de precios ni numeración fiscal.
- Los seis servicios son intereses para una futura cotización personalizada. No se incorporan al cálculo ni generan entregables técnicos. La vista previa adapta el contenido a pantalla y el PDF lo pagina en A4. Ambos usan la misma configuración, el mismo resultado de estimate y una imagen derivada del SVG actual.
- `app/quotePdf.ts` y jsPDF se cargan al descargar. Manrope 400 y 600 en public/fonts son instancias TTF de la fuente latina de Fontsource, con licencia OFL adjunta. La descarga funciona sin datos personales. La referencia se genera en un contexto seguro (HTTPS o localhost).
- El formulario local usa Proposal para asociar datos de contacto y Quote. Los campos se descartan al cerrar. Antes de habilitar el envío hace falta un receptor real y validación del lado servidor. No guardar los datos personales en localStorage.
- Verificar en 360, 390, 768 y 1440 px. Comparar rango, partidas, imagen y referencia al previsualizar y descargar. Probar medidas pendientes, todos los extras, restauración de servicios, edición, reinicio y validación del formulario.

## Validación

Con Node 24 ejecutar `npm test` para el motor, `npm run typecheck`, `npm run lint`, `npm run build` y `npm start`. En Chromium comprobar los siete pasos, medidas inválidas, actualización del dibujo, resumen, recarga, retroceso y reinicio. Revisar consola y anchos 360, 390, 430, 768, 1280, 1440 y 1920 px.

## Interfaz del bloque 2

- Las tarjetas y la proyección isométrica comparten los patrones SVG originales de `app/Surface.tsx`. Las muestras son provisionales. La textura se combina con el color elegido en los frentes inferiores y la mesada. Los muebles altos conservan la madera de referencia.
- Para sumar otra vista, consumir el mismo objeto Kitchen que recibe Preview. Los nombres internos y los valores de almacenamiento de la versión anterior siguen vigentes. La interfaz usa «Mesada» para el campo top.
- En celulares de al menos 600 px de alto, las opciones se desplazan dentro del panel entre la vista y la navegación inferior. En ventanas más bajas se desplaza la página completa. En anchos menores a 1120 px se leen las tres medidas bajo el dibujo en lugar de cotas diagonales.
- El resumen permite volver a cada etapa. El desglose distingue el total del subtotal parcial. La solicitud de asesoramiento queda pendiente de integración.
