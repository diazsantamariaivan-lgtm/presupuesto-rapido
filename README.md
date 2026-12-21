# Presupuesto rápido

App para hacer presupuestos por partidas (cada portilla o trabajo con su precio y el total de la obra), con catálogo de materiales, cobros (adelantos y lo que falta), gastos reales y márgenes sobre coste.

- Se instala en el móvil o en el PC desde el enlace de GitHub Pages: menú del navegador → **Instalar aplicación**.
- Funciona sin internet. Los datos se guardan **solo en el dispositivo**; en este repositorio solo está el código, nunca datos de clientes.
- Copia de seguridad: Ajustes → Copia de seguridad (Excel).

## Publicar una versión nueva
Cambiar `APP_VERSION` en `index.html` y `VERSION` en `sw.js` (mismo número). La app avisa sola de que hay versión nueva.
