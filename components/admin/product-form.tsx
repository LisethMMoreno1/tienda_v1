"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, X, Upload, Image as ImageIcon } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface ProductFormProps {
  product?: any
  onSave: () => void
  onCancel: () => void
}

export function ProductForm({ product, onSave, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    brand: "",
    category: "",
    color: "",
    images: [] as string[],
    is_active: true,
  })

  const [sizes, setSizes] = useState<{ size: string; stock_quantity: number; is_available: boolean }[]>([])
  const [newSize, setNewSize] = useState("")
  const [newStock, setNewStock] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [imageFiles, setImageFiles] = useState<File[]>([])
  const [imageUrls, setImageUrls] = useState<string[]>([])

  const supabase = createClient()

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        description: product.description || "",
        price: product.price?.toString() || "",
        brand: product.brand || "",
        category: product.category || "",
        color: product.color || "",
        images: product.images || [],
        is_active: product.is_active ?? true,
      })
      setSizes(product.product_sizes || [])
      setImageUrls(product.images || [])
    }
  }, [product])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    
    if (files.length + imageUrls.length > 5) {
      alert("Máximo 5 imágenes permitidas")
      return
    }

    setImageFiles(prev => [...prev, ...files])
  }

  const removeImage = (index: number, isFile: boolean) => {
    if (isFile) {
      setImageFiles(prev => prev.filter((_, i) => i !== index))
    } else {
      setImageUrls(prev => prev.filter((_, i) => i !== index))
    }
  }

  const uploadImages = async (): Promise<string[]> => {
    const uploadedUrls: string[] = []
    
    for (const file of imageFiles) {
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `product-images/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) {
        throw new Error(`Error uploading ${file.name}: ${uploadError.message}`)
      }

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      uploadedUrls.push(publicUrl)
    }

    return uploadedUrls
  }

  const handleAddSize = () => {
    if (newSize && newStock) {
      const existingSize = sizes.find((s) => s.size === newSize)
      if (existingSize) {
        setSizes(
          sizes.map((s) =>
            s.size === newSize ? { ...s, stock_quantity: Number.parseInt(newStock), is_available: true } : s,
          ),
        )
      } else {
        setSizes([
          ...sizes,
          {
            size: newSize,
            stock_quantity: Number.parseInt(newStock),
            is_available: true,
          },
        ])
      }
      setNewSize("")
      setNewStock("")
    }
  }

  const handleRemoveSize = (sizeToRemove: string) => {
    setSizes(sizes.filter((s) => s.size !== sizeToRemove))
  }

  const handleUpdateStock = (size: string, stock: number) => {
    setSizes(sizes.map((s) => (s.size === size ? { ...s, stock_quantity: stock, is_available: stock > 0 } : s)))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validar que haya al menos una imagen
    if (imageUrls.length === 0 && imageFiles.length === 0) {
      alert("Debes subir al menos una imagen del producto")
      return
    }

    setIsLoading(true)

    try {
      // Subir nuevas imágenes si las hay
      let finalImageUrls = [...imageUrls]
      if (imageFiles.length > 0) {
        const newImageUrls = await uploadImages()
        finalImageUrls = [...imageUrls, ...newImageUrls]
      }

      const productData = {
        name: formData.name,
        description: formData.description,
        price: Number.parseFloat(formData.price),
        brand: formData.brand,
        category: formData.category,
        color: formData.color,
        images: finalImageUrls,
        is_active: formData.is_active,
      }

      let productId = product?.id

      if (product) {
        // Update existing product
        const { error } = await supabase.from("products").update(productData).eq("id", product.id)

        if (error) throw error
      } else {
        // Create new product
        const { data, error } = await supabase.from("products").insert(productData).select().single()

        if (error) throw error
        productId = data.id
      }

      // Update sizes
      if (productId) {
        // Delete existing sizes
        await supabase.from("product_sizes").delete().eq("product_id", productId)

        // Insert new sizes
        if (sizes.length > 0) {
          const sizesData = sizes.map((size) => ({
            product_id: productId,
            size: size.size,
            stock_quantity: size.stock_quantity,
            is_available: size.is_available,
          }))

          const { error: sizesError } = await supabase.from("product_sizes").insert(sizesData)

          if (sizesError) throw sizesError
        }
      }

      onSave()
    } catch (error) {
      console.error("Error saving product:", error)
      alert("Error al guardar el producto")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onCancel}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <CardTitle>{product ? "Editar Producto" : "Nuevo Producto"}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre del Producto *</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>

              <div>
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="price">Precio *</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <Label htmlFor="brand">Marca</Label>
                <Input id="brand" name="brand" value={formData.brand} onChange={handleInputChange} />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="category">Categoría</Label>
                <Input id="category" name="category" value={formData.category} onChange={handleInputChange} />
              </div>

              <div>
                <Label htmlFor="color">Color</Label>
                <Input id="color" name="color" value={formData.color} onChange={handleInputChange} />
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
                />
                <Label htmlFor="is_active">Producto Activo</Label>
              </div>
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Imágenes del Producto *</h3>
            <p className="text-sm text-muted-foreground">
              Mínimo 1 imagen, máximo 5 imágenes. Formatos soportados: JPG, PNG, WebP
            </p>

            <div className="flex items-center gap-2">
              <Input
                id="images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                disabled={imageUrls.length + imageFiles.length >= 5}
                className="max-w-xs"
              />
              <Label htmlFor="images" className="cursor-pointer">
                <Button type="button" variant="outline" disabled={imageUrls.length + imageFiles.length >= 5}>
                  <Upload className="w-4 h-4 mr-2" />
                  Subir Imágenes
                </Button>
              </Label>
            </div>

            {/* Image Preview */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {/* Existing images */}
              {imageUrls.map((url, index) => (
                <div key={`existing-${index}`} className="relative group">
                  <img
                    src={url}
                    alt={`Producto ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(index, false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}

              {/* New uploaded images */}
              {imageFiles.map((file, index) => (
                <div key={`new-${index}`} className="relative group">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Nueva imagen ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(index, true)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}

              {/* Placeholder for empty slots */}
              {Array.from({ length: 5 - (imageUrls.length + imageFiles.length) }).map((_, index) => (
                <div key={`placeholder-${index}`} className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                    <span className="text-xs">Vacío</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-sm text-muted-foreground">
              {imageUrls.length + imageFiles.length} de 5 imágenes utilizadas
            </div>
          </div>

          {/* Sizes Management */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Tallas y Stock</h3>

            <div className="flex gap-2">
              <Input
                placeholder="Talla (ej: 42)"
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
                className="w-32"
              />
              <Input
                placeholder="Stock"
                type="number"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                className="w-32"
              />
              <Button type="button" onClick={handleAddSize}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <div key={size.size} className="flex items-center gap-2 p-2 border rounded-lg">
                  <Badge variant="outline">Talla {size.size}</Badge>
                  <Input
                    type="number"
                    value={size.stock_quantity}
                    onChange={(e) => handleUpdateStock(size.size, Number.parseInt(e.target.value) || 0)}
                    className="w-20"
                  />
                  <Button type="button" variant="ghost" size="icon" onClick={() => handleRemoveSize(size.size)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Guardando..." : "Guardar Producto"}
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
