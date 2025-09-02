"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MessageCircle, CreditCard, Settings, ExternalLink } from "lucide-react"
import { config } from "@/lib/config"
import { toast } from "@/hooks/use-toast"

export function IntegrationsSettings() {
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsapp.phoneNumber)
  const [shopifyDomain, setShopifyDomain] = useState(config.shopify.storeDomain)

  const handleSaveWhatsApp = () => {
    // In a real app, you would save this to your database or environment variables
    toast({
      title: "Configuración guardada",
      description: "La configuración de WhatsApp ha sido actualizada.",
    })
  }

  const handleSaveShopify = () => {
    // In a real app, you would save this to your database or environment variables
    toast({
      title: "Configuración guardada",
      description: "La configuración de Shopify ha sido actualizada.",
    })
  }

  const testWhatsApp = () => {
    const testMessage = "Hola! Este es un mensaje de prueba desde SoleStyle."
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(testMessage)}`
    window.open(url, "_blank")
  }

  const testShopify = () => {
    const url = `https://${shopifyDomain}`
    window.open(url, "_blank")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Configuración de Integraciones</h2>
        <p className="text-muted-foreground">Configura las integraciones con WhatsApp y Shopify</p>
      </div>

      {/* WhatsApp Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-green-600" />
            WhatsApp Business
            <Badge variant="default" className="ml-auto">
              Activo
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="whatsapp-number">Número de WhatsApp Business</Label>
              <Input
                id="whatsapp-number"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="3012447447"
                helperText="Formato: código de país + número (sin + ni espacios)"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Ejemplo: 573001234567 para Colombia, 5491123456789 para Argentina
              </p>
            </div>
            <div>
              <Label htmlFor="business-name">Nombre del Negocio</Label>
              <Input id="business-name" value={config.whatsapp.businessName} disabled />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSaveWhatsApp}>Guardar Configuración</Button>
            <Button variant="outline" onClick={testWhatsApp}>
              <ExternalLink className="w-4 h-4 mr-2" />
              Probar WhatsApp
            </Button>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">¿Cómo configurar WhatsApp Business?</h4>
            <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
              <li>Descarga WhatsApp Business en tu teléfono</li>
              <li>Configura tu número de negocio</li>
              <li>Ingresa ese número aquí (con código de país)</li>
              <li>Los clientes podrán enviarte pedidos directamente</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {/* Shopify Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            Shopify Store
            <Badge variant={shopifyDomain !== "your-store.myshopify.com" ? "default" : "secondary"} className="ml-auto">
              {shopifyDomain !== "your-store.myshopify.com" ? "Configurado" : "Pendiente"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="shopify-domain">Dominio de Shopify</Label>
              <Input
                id="shopify-domain"
                value={shopifyDomain}
                onChange={(e) => setShopifyDomain(e.target.value)}
                placeholder="tu-tienda.myshopify.com"
              />
              <p className="text-xs text-muted-foreground mt-1">Tu dominio de Shopify sin https://</p>
            </div>
            <div>
              <Label htmlFor="storefront-token">Storefront Access Token</Label>
              <Input id="storefront-token" type="password" placeholder="Configurado en el servidor" disabled />
              <p className="text-xs text-muted-foreground mt-1">Token configurado de forma segura en el servidor</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSaveShopify}>Guardar Configuración</Button>
            <Button variant="outline" onClick={testShopify}>
              <ExternalLink className="w-4 h-4 mr-2" />
              Abrir Tienda
            </Button>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <h4 className="font-semibold mb-2">¿Cómo configurar Shopify?</h4>
            <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
              <li>Crea una cuenta en Shopify</li>
              <li>Configura tu tienda y productos</li>
              <li>Obtén tu Storefront Access Token desde el admin</li>
              <li>Configura el token en las variables de entorno del servidor</li>
              <li>Ingresa tu dominio de Shopify aquí</li>
            </ol>
          </div>
        </CardContent>
      </Card>

      {/* Shipping Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Configuración de Envíos
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Costo de Envío Estándar</Label>
              <div className="text-2xl font-bold text-primary">${config.shipping.standardShippingCost}</div>
            </div>
            <div>
              <Label>Envío Gratis desde</Label>
              <div className="text-2xl font-bold text-green-600">${config.shipping.freeShippingThreshold}</div>
            </div>
          </div>

          <Separator />

          <div className="text-sm text-muted-foreground">
            <p>
              <strong>Política actual:</strong> Envío gratis en compras superiores a $
              {config.shipping.freeShippingThreshold}. Costo estándar: ${config.shipping.standardShippingCost}.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
