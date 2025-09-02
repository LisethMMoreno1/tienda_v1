# Configuración de Moneda en Pesos Colombianos (COP)

## 🎯 **Descripción**

Este documento explica cómo configurar la aplicación para usar la moneda en Pesos Colombianos (COP) en lugar de dólares estadounidenses.

## 💰 **Cambios Realizados**

### **1. Componentes Actualizados**

#### **Carrito de Compras (`cart-content.tsx`)**
- **Subtotal**: `${state.total.toLocaleString('es-CO')} COP`
- **Total**: `${state.total.toLocaleString('es-CO')} COP`

#### **Tarjetas de Productos (`product-card.tsx`)**
- **Precio**: `${product.price.toLocaleString('es-CO')} COP`

#### **Detalles de Producto (`product-details.tsx`)**
- **Precio**: `${product.price.toLocaleString('es-CO')} COP`

#### **Items del Carrito (`cart-item.tsx`)**
- **Precio total**: `${(item.product.price * item.quantity).toLocaleString('es-CO')} COP`

#### **Grid de Ofertas (`ofertas-grid.tsx`)**
- **Precio con descuento**: `${product.discountedPrice.toLocaleString('es-CO')} COP`
- **Precio original**: `${product.originalPrice.toLocaleString('es-CO')} COP`
- **Ahorro**: `${(product.originalPrice - product.discountedPrice).toLocaleString('es-CO')} COP`

### **2. Información de Envío Gratis**

#### **Hero de Ofertas (`ofertas-hero.tsx`)**
- **Envío gratis**: "En pedidos +$200.000 COP"

#### **Banner de Promociones (`promociones-banner.tsx`)**
- **Envío gratis**: "En pedidos +$200.000 COP"

#### **Grid de Ofertas (`ofertas-grid.tsx`)**
- **Envío gratis**: "En pedidos +$200.000 COP"

## 🔧 **Configuración de Base de Datos**

### **Script SQL para Actualizar Precios**

Ejecuta el script `scripts/013_update_prices_to_cop.sql` en Supabase:

```sql
-- Actualizar precios de productos a Pesos Colombianos (COP)
UPDATE public.products 
SET price = CASE 
  WHEN name = 'Nike Air Max 270' THEN 639960  -- 159.99 USD * 4000
  WHEN name = 'Adidas Ultraboost 22' THEN 759960  -- 189.99 USD * 4000
  WHEN name = 'Converse Chuck Taylor' THEN 319960  -- 79.99 USD * 4000
  WHEN name = 'Vans Old Skool' THEN 359960  -- 89.99 USD * 4000
  WHEN name = 'Puma RS-X' THEN 519960  -- 129.99 USD * 4000
  WHEN name = 'New Balance 990v5' THEN 799960  -- 199.99 USD * 4000
  ELSE price * 4000
END
WHERE price < 1000;
```

### **Tasa de Cambio Utilizada**
- **1 USD = 4,000 COP** (aproximada)
- **Precios actualizados** para reflejar el mercado colombiano

## 📊 **Ejemplos de Precios Convertidos**

| Producto | Precio Original (USD) | Precio Convertido (COP) |
|----------|----------------------|-------------------------|
| Nike Air Max 270 | $159.99 | $639,960 COP |
| Adidas Ultraboost 22 | $189.99 | $759,960 COP |
| Converse Chuck Taylor | $79.99 | $319,960 COP |
| Vans Old Skool | $89.99 | $359,960 COP |
| Puma RS-X | $129.99 | $519,960 COP |
| New Balance 990v5 | $199.99 | $799,960 COP |

## 🎨 **Formato de Números**

### **Función Utilizada**
```javascript
price.toLocaleString('es-CO')
```

### **Ejemplos de Formato**
- **639,960** → **639.960** (formato colombiano)
- **1,234,567** → **1.234.567** (formato colombiano)

### **Configuración Regional**
- **Locale**: `es-CO` (Español de Colombia)
- **Separador de miles**: Punto (.)
- **Separador decimal**: Coma (,)

## 🚀 **Pasos para Implementar**

### **1. Ejecutar Script SQL**
```bash
# En Supabase SQL Editor
# Ejecutar: scripts/013_update_prices_to_cop.sql
```

### **2. Verificar Componentes**
- Asegurarse de que todos los componentes estén actualizados
- Verificar que el formato de números sea correcto

### **3. Probar Funcionalidad**
- Verificar precios en tarjetas de productos
- Verificar precios en detalles de producto
- Verificar precios en carrito de compras
- Verificar precios en página de ofertas

## 📱 **Componentes Afectados**

### **Páginas**
- ✅ Página principal (`/`)
- ✅ Página de productos (`/product/[id]`)
- ✅ Página de carrito (`/cart`)
- ✅ Página de ofertas (`/ofertas`)

### **Componentes**
- ✅ `ProductCard`
- ✅ `ProductDetails`
- ✅ `CartContent`
- ✅ `CartItem`
- ✅ `OfertasGrid`
- ✅ `OfertasHero`
- ✅ `PromocionesBanner`

## 🔍 **Verificación**

### **Comandos de Verificación**
```sql
-- Verificar precios en la base de datos
SELECT 
  name,
  price,
  CONCAT('$', TO_CHAR(price, 'FM999,999,999'), ' COP') as formatted_price
FROM public.products
ORDER BY price DESC;
```

### **Puntos de Verificación**
1. **Precios en tarjetas**: Deben mostrar formato colombiano
2. **Precios en detalles**: Deben mostrar formato colombiano
3. **Carrito**: Debe calcular totales en COP
4. **Ofertas**: Deben mostrar descuentos en COP
5. **Envío gratis**: Debe mostrar $200.000 COP

## 🎯 **Beneficios**

### **Para Usuarios Colombianos**
- **Precios familiares**: En la moneda local
- **Formato familiar**: Separadores de miles con punto
- **Sin confusión**: No hay conversión de moneda

### **Para el Negocio**
- **Mercado local**: Enfocado en Colombia
- **Precios competitivos**: Ajustados al mercado local
- **UX mejorada**: Experiencia más natural para usuarios colombianos

## 🔮 **Futuras Mejoras**

1. **Configuración dinámica**: Permitir cambiar moneda desde admin
2. **Múltiples monedas**: Soporte para diferentes países
3. **Tasas de cambio**: Actualización automática de precios
4. **Formatos regionales**: Soporte para diferentes formatos de números

## 📝 **Notas Importantes**

- **Tasa de cambio fija**: 1 USD = 4,000 COP (aproximada)
- **Formato colombiano**: Puntos para miles, comas para decimales
- **Envío gratis**: Umbral actualizado a $200.000 COP
- **Compatibilidad**: Todos los componentes actualizados
