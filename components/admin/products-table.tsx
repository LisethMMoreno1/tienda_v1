"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Edit, Trash2, Eye, EyeOff } from "lucide-react"
import Image from "next/image"

interface Product {
  id: string
  name: string
  description: string
  price: number
  brand: string
  category: string
  color: string
  images: string[]
  is_active: boolean
  created_at: string
  product_sizes: {
    size: string
    stock_quantity: number
    is_available: boolean
  }[]
}

interface ProductsTableProps {
  products: Product[]
  isLoading: boolean
  onEdit: (product: Product) => void
  onDelete: (productId: string) => void
}

export function ProductsTable({ products, isLoading, onEdit, onDelete }: ProductsTableProps) {
  if (isLoading) {
    return <div className="text-center py-8">Cargando productos...</div>
  }

  if (products.length === 0) {
    return <div className="text-center py-8">No hay productos registrados</div>
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Imagen</TableHead>
            <TableHead>Producto</TableHead>
            <TableHead>Marca</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Stock Total</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const totalStock = product.product_sizes.reduce((sum, size) => sum + size.stock_quantity, 0)

            return (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={product.images[0] || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-muted-foreground">{product.category}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{product.brand}</Badge>
                </TableCell>
                <TableCell className="font-medium">${product.price}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span>{totalStock}</span>
                    <Badge variant="outline" className="text-xs">
                      {product.product_sizes.length} tallas
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {product.is_active ? (
                      <>
                        <Eye className="w-4 h-4 text-green-600" />
                        <Badge variant="default">Activo</Badge>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-4 h-4 text-gray-400" />
                        <Badge variant="secondary">Inactivo</Badge>
                      </>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" onClick={() => onEdit(product)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => onDelete(product.id)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
