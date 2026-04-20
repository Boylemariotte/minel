# Flor Artesanal - Ramos y Flores Hechas a Mano

Una página web elegante para vender ramos y flores artesanales, diseñada con una paleta de colores dorada y azul real.

## Características

- **Diseño Responsivo**: Funciona perfectamente en móviles, tablets y desktop
- **Paleta de Colores Elegante**: Dorado (#D4AF37) y Azul Real (#002366)
- **Animaciones Suaves**: Efectos de scroll y hover interactivos
- **Formulario de Contacto**: Para pedidos personalizados
- **Catálogo de Productos**: Galería de ramos y arreglos florales
- **Navegación Intuitiva**: Menú móvil y escritorio

## Estructura del Proyecto

```
FlorArtesanal/
|-- index.html          # Página principal
|-- styles.css          # Estilos CSS con variables de color
|-- script.js           # Interactividades JavaScript
|-- README.md           # Documentación
```

## Paleta de Colores

### Colores Principales
- **Gold (Dorado)**: `#D4AF37`
- **Gold Light (Dorado Claro)**: `#F4D06F`
- **Gold Dark (Dorado Oscuro)**: `#AA8C2C`
- **Royal Blue (Azul Real)**: `#002366`
- **Midnight (Medianoche)**: `#0F172A`
- **Rich Black (Negro Profundo)**: `#0A0A0A`

### Uso de Colores
- **Fondo principal**: `--color-rich-black (#0A0A0A)`
- **Acentos y botones**: `--color-gold (#D4AF37)`
- **Texto**: Blanco sobre fondo negro
- **Hover efectos**: `--color-gold-light (#F4D06F)`

## Tecnologías Utilizadas

- **HTML5**: Semántico y accesible
- **CSS3**: Variables personalizadas, Grid, Flexbox
- **JavaScript Vanilla**: Sin dependencias externas
- **Google Fonts**: Playfair Display y Montserrat

## Secciones de la Página

1. **Hero**: Presentación principal con llamada a la acción
2. **Catálogo**: Galería de productos con precios
3. **Nosotros**: Información sobre el taller artesanal
4. **Proceso**: Pasos del proceso creativo
5. **Contacto**: Formulario para pedidos personalizados

## Características Técnicas

### CSS
- Variables CSS para consistencia de colores
- Grid y Flexbox para layouts responsivos
- Animaciones y transiciones suaves
- Media queries para diseño adaptativo

### JavaScript
- Menú móvil interactivo
- Smooth scrolling entre secciones
- Validación de formularios
- Efectos de parallax y animaciones al scroll
- Intersection Observer para animaciones de entrada

### Optimización
- Imágenes optimizadas con lazy loading
- Código minificado y optimizado
- Performance optimizada con debouncing
- SEO friendly con estructura semántica

## Cómo Usar

1. **Clonar o descargar el proyecto**
2. **Abrir `index.html` en un navegador**
3. **O usar un servidor local**:
   ```bash
   # Con Python
   python -m http.server 8000
   
   # Con Node.js
   npx serve .
   ```

## Personalización

### Cambiar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --color-gold: #D4AF37;
    --color-royal-blue: #002366;
    /* ... otras variables */
}
```

### Agregar Productos
Edita el grid de productos en `index.html`:
```html
<div class="product-card">
    <div class="product-image">
        <img src="URL_DE_IMAGEN" alt="Nombre del Producto">
        <div class="product-overlay">
            <button class="product-btn">Ver Detalles</button>
        </div>
    </div>
    <div class="product-info">
        <h3>Nombre del Producto</h3>
        <p>Descripción breve</p>
        <span class="product-price">$XX.XX</span>
    </div>
</div>
```

### Contacto
Actualiza la información de contacto en la sección correspondiente de `index.html`.

## Navegación

- **Header fijo** con efecto al hacer scroll
- **Menú móvil** con animación slide-in
- **Smooth scrolling** entre secciones
- **Botones de llamada a la acción** estratégicamente ubicados

## Formulario de Pedido

El formulario incluye:
- Validación en tiempo real
- Mensajes de éxito/error
- Diseño responsivo
- Feedback visual

## Compatibilidad del Navegador

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Licencia

Este proyecto es de uso libre para fines comerciales y personales.

---

**Creado con amor y flores para Flor Artesanal**
