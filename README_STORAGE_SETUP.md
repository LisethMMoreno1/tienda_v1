# Configuración del Almacenamiento de Supabase para Imágenes

## Estructura de la Base de Datos

### **Tabla `products`**
- **Campo `images`**: Array de strings que contiene las URLs de las imágenes
- **Tipo**: `TEXT[]` (array de texto)
- **Ejemplo**: `['url1.jpg', 'url2.jpg', 'url3.jpg']`

### **Tabla `product_sizes`**
- **NO contiene imágenes**
- Solo maneja: talla, stock, disponibilidad
- Las imágenes están en la tabla `products`, no en `product_sizes`

### **Flujo de Datos**
1. **Admin sube imágenes** → Se almacenan en Supabase Storage
2. **URLs se guardan** → En el campo `images` de la tabla `products`
3. **Frontend muestra imágenes** → Desde `product.images`

## Paso 1: Crear el Bucket de Almacenamiento

Para que la funcionalidad de subida de imágenes funcione correctamente, necesitas crear un bucket de almacenamiento en Supabase.

### Opción A: Usar el SQL Editor de Supabase

1. Ve a tu proyecto de Supabase
2. Navega a **SQL Editor**
3. Ejecuta el siguiente script SQL:

```sql
-- Crear bucket de almacenamiento para imágenes de productos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'products',
  'products',
  true,
  5242880, -- 5MB límite por archivo
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
) ON CONFLICT (id) DO NOTHING;

-- Crear políticas de acceso público para el bucket de productos
-- Permitir que cualquiera pueda ver las imágenes
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'products');

-- Permitir que solo los usuarios autenticados puedan subir imágenes
CREATE POLICY "Authenticated users can upload images" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'products' 
  AND auth.role() = 'authenticated'
);

-- Permitir que solo los usuarios autenticados puedan actualizar imágenes
CREATE POLICY "Authenticated users can update images" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'products' 
  AND auth.role() = 'authenticated'
);

-- Permitir que solo los usuarios autenticados puedan eliminar imágenes
CREATE POLICY "Authenticated users can delete images" ON storage.objects
FOR DELETE USING (
  bucket_id = 'products' 
  AND auth.role() = 'authenticated'
);
```

### Opción B: Usar la Interfaz Web de Supabase

1. Ve a tu proyecto de Supabase
2. Navega a **Storage** en el menú lateral
3. Haz clic en **Create a new bucket**
4. Configura el bucket:
   - **Name**: `products`
   - **Public bucket**: ✅ Marcar como público
   - **File size limit**: `5 MB`
   - **Allowed MIME types**: `image/jpeg, image/png, image/webp, image/gif`

## Paso 2: Corregir las Políticas de Row Level Security (RLS)

**IMPORTANTE**: Si recibes el error `"new row violates row-level security policy for table 'products'"`, necesitas ejecutar este script adicional:

```sql
-- Corregir políticas de Row Level Security para la tabla products
-- Primero, eliminar las políticas existentes que pueden estar causando conflictos
DROP POLICY IF EXISTS "Anyone can view active products" ON public.products;
DROP POLICY IF EXISTS "Admins can manage products" ON public.products;

-- Crear políticas más específicas y claras

-- Política para que cualquiera pueda ver productos activos
CREATE POLICY "Anyone can view active products" ON public.products
  FOR SELECT USING (is_active = true);

-- Política para que los admins puedan ver todos los productos (activos e inactivos)
CREATE POLICY "Admins can view all products" ON public.products
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Política para que los admins puedan crear productos
CREATE POLICY "Admins can insert products" ON public.products
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Política para que los admins puedan actualizar productos
CREATE POLICY "Admins can update products" ON public.products
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Política para que los admins puedan eliminar productos
CREATE POLICY "Admins can delete products" ON public.products
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

## Paso 3: Verificar el Rol del Usuario

Después de corregir las políticas RLS, verifica que tu usuario tenga el rol de administrador:

```sql
-- Verificar el usuario actual y su rol
SELECT 
  auth.uid() as current_user_id,
  p.email,
  p.full_name,
  p.role
FROM public.profiles p
WHERE p.id = auth.uid();

-- Si no tienes rol de admin, actualízalo (reemplaza con tu email)
UPDATE public.profiles 
SET role = 'admin'
WHERE email = 'tu-email@ejemplo.com';
```

## Paso 4: Agregar Imágenes de Ejemplo

Para probar que las imágenes funcionen correctamente, puedes ejecutar este script para agregar imágenes reales:

```sql
-- Agregar imágenes reales a los productos existentes
UPDATE public.products 
SET images = ARRAY[
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
  'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop'
]
WHERE name = 'Nike Air Max 270';
```

## Paso 5: Verificar las Políticas de Seguridad

Después de crear el bucket, asegúrate de que las políticas de seguridad estén configuradas correctamente:

1. Ve a **Storage** > **Policies**
2. Verifica que el bucket `products` tenga las siguientes políticas:
   - **Public Access**: Para permitir que cualquiera vea las imágenes
   - **Authenticated users can upload images**: Para permitir subidas
   - **Authenticated users can update images**: Para permitir actualizaciones
   - **Authenticated users can delete images**: Para permitir eliminaciones

## Paso 6: Probar la Funcionalidad

Una vez configurado el almacenamiento:

1. Ve a la sección de administración de tu aplicación
2. Intenta crear o editar un producto
3. Sube algunas imágenes de prueba
4. Verifica que las imágenes se muestren correctamente

## Notas Importantes

- **Límite de archivos**: Máximo 5 imágenes por producto
- **Tamaño máximo**: 5MB por imagen
- **Formatos soportados**: JPG, PNG, WebP, GIF
- **Almacenamiento**: Las imágenes se guardan en el bucket `products` de Supabase
- **URLs públicas**: Las imágenes son accesibles públicamente para mostrar en el catálogo
- **Permisos**: Solo usuarios con rol 'admin' pueden crear/editar productos
- **Ubicación**: Las imágenes se almacenan en `products.images`, NO en `product_sizes`

## Solución de Problemas

### Error: "Bucket not found"
- Verifica que el bucket `products` esté creado correctamente
- Asegúrate de que el nombre del bucket coincida exactamente

### Error: "Policy violation"
- Verifica que las políticas de seguridad estén configuradas
- Asegúrate de que el usuario esté autenticado

### Error: "new row violates row-level security policy for table 'products'"
- **Este es el error más común**
- Ejecuta el script del Paso 2 para corregir las políticas RLS
- Verifica que tu usuario tenga rol de 'admin'
- Ejecuta el script del Paso 3 para verificar/actualizar tu rol

### Error: "File too large"
- Verifica que el archivo no exceda 5MB
- Comprime la imagen si es necesario

### Error: "Invalid file type"
- Verifica que el archivo sea una imagen válida
- Asegúrate de que el formato esté en la lista de tipos permitidos

### No se ven las imágenes
- Verifica que el campo `images` en la tabla `products` contenga URLs válidas
- Ejecuta el script del Paso 4 para agregar imágenes de ejemplo
- Verifica que las políticas RLS permitan ver los productos
