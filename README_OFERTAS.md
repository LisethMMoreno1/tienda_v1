# Página de Ofertas Especiales

## 🎯 **Descripción**

Página dedicada a mostrar ofertas especiales, promociones y descuentos en zapatillas. Incluye promociones como 2x1, descuentos por porcentaje, y ofertas flash.

## 🏗️ **Estructura de la Página**

### **1. Hero Section (`OfertasHero`)**
- Badge de "OFERTAS ESPECIALES"
- Título principal con gradiente
- Estadísticas de ofertas (2x1, 30%, 3x2)
- Botones de acción
- Información de envío gratis

### **2. Banner de Promociones (`PromocionesBanner`)**
- Tarjetas de promociones especiales
- Diferentes tipos de ofertas (2x1, 3x2, descuentos)
- Productos incluidos en cada promoción
- Fechas de validez
- Banner de envío gratis

### **3. Grid de Productos (`OfertasGrid`)**
- Productos con precios tachados
- Porcentajes de descuento
- Precios originales vs. oferta
- Tallas disponibles
- Botones de acción (ver, favoritos, carrito)
- Banner de ofertas flash

## 📁 **Archivos Creados**

1. **`app/ofertas/page.tsx`** - Página principal de ofertas
2. **`components/ofertas-hero.tsx`** - Hero section de ofertas
3. **`components/promociones-banner.tsx`** - Banner de promociones
4. **`components/ofertas-grid.tsx`** - Grid de productos en oferta
5. **`scripts/012_add_special_offers.sql`** - Script para crear tablas de ofertas

## 🎨 **Características de Diseño**

### **Colores y Estilos**
- **Gradientes**: `from-primary/10 via-primary/5 to-background`
- **Badges de descuento**: Rojo para 2x1, naranja para 3x2, verde para descuentos
- **Hover effects**: Escalado de imágenes, cambios de color
- **Transiciones**: Suaves y fluidas (300ms)

### **Responsive Design**
- **Mobile**: 1 columna
- **Tablet**: 2 columnas
- **Desktop**: 3-4 columnas
- **Grid adaptativo** para diferentes tamaños de pantalla

## 🚀 **Funcionalidades**

### **Promociones Simuladas**
- **2x1 en Zapatillas Deportivas**: 50% de descuento
- **30% en Running**: Descuento por categoría
- **3x2 en Casuales**: 33% de descuento
- **Ofertas Flash**: 40% de descuento por 24h

### **Interactividad**
- **Hover effects** en productos
- **Overlay de botones** (ver, favoritos, carrito)
- **Animaciones** de escala y transición
- **Badges dinámicos** según tipo de oferta

## 📊 **Base de Datos**

### **Tablas Creadas**
1. **`special_offers`**: Ofertas especiales del sistema
2. **`product_offers`**: Productos específicos en oferta

### **Tipos de Descuento**
- `percentage`: Descuento por porcentaje
- `fixed`: Descuento fijo en dinero
- `2x1`: Lleva 2 por el precio de 1
- `3x2`: Lleva 3 por el precio de 2

## 🔧 **Configuración**

### **1. Ejecutar Script SQL**
```sql
-- Ejecutar scripts/012_add_special_offers.sql
```

### **2. Verificar Componentes**
- Asegurarse de que todos los componentes estén importados
- Verificar que las rutas estén configuradas correctamente

### **3. Personalizar Ofertas**
- Modificar las ofertas en `scripts/012_add_special_offers.sql`
- Ajustar porcentajes y tipos de descuento
- Cambiar fechas de validez

## 🎯 **Casos de Uso**

### **Para Administradores**
- Crear nuevas ofertas especiales
- Asignar productos a promociones
- Gestionar fechas de validez
- Controlar porcentajes de descuento

### **Para Usuarios**
- Ver todas las ofertas disponibles
- Comparar precios originales vs. oferta
- Aprovechar promociones por tiempo limitado
- Acceder a descuentos especiales

## 🔮 **Futuras Mejoras**

1. **Sistema de Cupones**: Códigos de descuento personalizados
2. **Ofertas por Email**: Notificaciones de ofertas
3. **Contador Regresivo**: Para ofertas flash
4. **Historial de Ofertas**: Seguimiento de promociones
5. **Ofertas Personalizadas**: Basadas en preferencias del usuario

## 📱 **Integración**

### **Con el Sistema Existente**
- **Header**: Navegación consistente
- **Productos**: Misma estructura de datos
- **Carrito**: Funcionalidad de compra
- **Diseño**: Mismo sistema de colores y componentes

### **Enlaces**
- **Hero principal**: Enlace a `/ofertas`
- **Navegación**: Acceso directo desde el header
- **Productos**: Enlaces a páginas de productos individuales

## ✨ **Características Destacadas**

- **Diseño atractivo** con gradientes y efectos visuales
- **Promociones realistas** que simulan una tienda real
- **Responsive completo** para todos los dispositivos
- **Integración perfecta** con el sistema existente
- **Fácil personalización** de ofertas y descuentos
- **UX optimizada** con hover effects y transiciones
