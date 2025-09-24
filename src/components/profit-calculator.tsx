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
import { cn } from "@/lib/utils";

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
  platformFee: 14,
};

export function ProfitCalculator() {
  const [formData, setFormData] = useState<FormData>(initialFormState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = (value: number[]) => {
    setFormData((prev) => ({ ...prev, platformFee: value[0] }));
  };

  const handleClear = () => {
    setFormData(initialFormState);
  };

  const sellingPrice = parseFloat(formData.sellingPrice) || 0;
  const productCost = parseFloat(formData.productCost) || 0;
  const shippingCost = parseFloat(formData.shippingCost) || 0;
  const platformFeePercent = formData.platformFee || 0;
  const marketingCost = parseFloat(formData.marketingCost) || 0;

  const platformFeeValue = sellingPrice * (platformFeePercent / 100);
  const totalCosts = productCost + shippingCost + platformFeeValue + marketingCost;

  const grossProfit = sellingPrice - totalCosts;
  const profitMargin = sellingPrice > 0 ? (grossProfit / sellingPrice) * 100 : 0;

  const formatCurrency = (value: number) => {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const getResultColor = (value: number) => {
    if (value > 0) return "text-green-400";
    if (value < 0) return "text-red-400";
    return "text-foreground";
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
        <Card className="lg:col-span-3 border-border shadow-lg shadow-primary/10">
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
                  name="sellingPrice"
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
                  name="productCost"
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
                name="shippingCost"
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
                name="platformFee"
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
                name="marketingCost"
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
          <Card className="flex-1 flex flex-col border-border shadow-lg shadow-primary/10">
            <CardHeader>
              <CardTitle>Lucro Bruto por Venda</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
              <p className={cn("text-5xl lg:text-6xl font-bold", getResultColor(grossProfit))}>
                {formatCurrency(grossProfit)}
              </p>
            </CardContent>
          </Card>
          <Card className="flex-1 flex flex-col border-border shadow-lg shadow-primary/10">
            <CardHeader>
              <CardTitle>Margem de Lucro</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
              <p className={cn("text-5xl lg:text-6xl font-bold", getResultColor(grossProfit))}>
                {profitMargin.toFixed(2).replace(".", ",")}%
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
