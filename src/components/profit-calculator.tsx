"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ZanvexisLogo } from "@/components/zanvexis-logo";

interface FormData {
  sellingPrice: string;
  productCost: string;
  shippingCost: string;
  marketingCost: string;
  platformFee: number;
}

const initialFormState: FormData = {
  sellingPrice: "",
  productCost: "",
  shippingCost: "",
  marketingCost: "",
  platformFee: 15,
};

export function ProfitCalculator() {
  const [formData, setFormData] = useState<FormData>(initialFormState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSliderChange = (value: number[]) => {
    setFormData((prev) => ({ ...prev, platformFee: value[0] }));
  };

  const handleClear = () => {
    setFormData(initialFormState);
  };

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      <header className="flex items-center gap-4">
        <ZanvexisLogo className="h-10 w-10 text-primary" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Calculadora de Lucro Real por Produto
        </h1>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Dados do Produto</CardTitle>
            <CardDescription>
              Insira as informações abaixo para calcular seu lucro.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="sellingPrice">Preço de Venda (R$)</Label>
                <Input
                  id="sellingPrice"
                  type="number"
                  placeholder="100.00"
                  value={formData.sellingPrice}
                  onChange={handleInputChange}
                />
                <p className="text-sm text-muted-foreground">
                  Por quanto você vende o produto?
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="productCost">Custo do Produto (R$)</Label>
                <Input
                  id="productCost"
                  type="number"
                  placeholder="30.00"
                  value={formData.productCost}
                  onChange={handleInputChange}
                />
                <p className="text-sm text-muted-foreground">
                  Quanto você paga pelo produto ao fornecedor?
                </p>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="shippingCost">Custo de Envio (R$)</Label>
              <Input
                id="shippingCost"
                type="number"
                placeholder="15.00"
                value={formData.shippingCost}
                onChange={handleInputChange}
              />
              <p className="text-sm text-muted-foreground">
                Qual o seu custo para enviar o produto ao cliente?
              </p>
            </div>
            <div className="space-y-4 pt-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="platformFee">Taxas da Plataforma (%)</Label>
                <span className="text-lg font-medium text-primary">
                  {formData.platformFee}%
                </span>
              </div>
              <Slider
                id="platformFee"
                min={0}
                max={30}
                step={1}
                value={[formData.platformFee]}
                onValueChange={handleSliderChange}
              />
              <p className="text-sm text-muted-foreground">
                Qual a porcentagem que a plataforma (Ex: Shopee, Mercado Livre)
                cobra?
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="marketingCost">
                Custo de Marketing (R$, opcional)
              </Label>
              <Input
                id="marketingCost"
                type="number"
                placeholder="10.00"
                value={formData.marketingCost}
                onChange={handleInputChange}
              />
              <p className="text-sm text-muted-foreground">
                Quanto você gasta em anúncios para fazer uma venda?
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={handleClear}>
              Limpar Campos
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2 flex flex-col gap-8">
          <Card className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle>Lucro Bruto por Venda</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
              <p className="text-5xl lg:text-6xl font-bold text-chart-2">
                R$ --,--
              </p>
            </CardContent>
          </Card>
          <Card className="flex-1 flex flex-col">
            <CardHeader>
              <CardTitle>Margem de Lucro</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
              <p className="text-5xl lg:text-6xl font-bold text-chart-2">
                --,-- %
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
