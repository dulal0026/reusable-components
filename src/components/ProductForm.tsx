"use client";

import { useState, type FormEvent } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

import type { Product } from "@/data/products";

type ProductFormData = Omit<Product, "id">;

interface ProductFormProps {
  onSubmit: (product: ProductFormData) => void;
  initialProduct?: Product;
  onCancel?: () => void;
}

export default function ProductForm({
  onSubmit,
  initialProduct,
  onCancel,
}: ProductFormProps) {
  const [name, setName] = useState(
    initialProduct?.name ?? ""
  );

  const [category, setCategory] = useState(
    initialProduct?.category ?? ""
  );

  const [price, setPrice] = useState(
    initialProduct?.price.toString() ?? ""
  );

  const [stock, setStock] = useState(
    initialProduct?.stock.toString() ?? ""
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !category.trim()) return;

    if (!price.trim() || !stock.trim()) return;

    const numericPrice = Number(price);
    const numericStock = Number(stock);

    if (
      !Number.isFinite(numericPrice) ||
      numericPrice < 0 ||
      !Number.isInteger(numericStock) ||
      numericStock < 0
    ) {
      return;
    }

    onSubmit({
      name: name.trim(),
      category: category.trim(),
      price: numericPrice,
      stock: numericStock,
    });

    if (!initialProduct) {
      setName("");
      setCategory("");
      setPrice("");
      setStock("");
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {initialProduct ? "Edit Product" : "Add Product"}
        </CardTitle>

        <CardDescription>
          Enter the product information.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <Input
            label="Product Name"
            placeholder="Enter product name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            required
          />

          <Input
            label="Category"
            placeholder="Enter category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            required
          />

          <Input
            label="Price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter price"
            value={price}
            onChange={(event) =>
              setPrice(event.target.value)
            }
            required
          />

          <Input
            label="Stock Quantity"
            type="number"
            min="0"
            step="1"
            placeholder="Enter quantity"
            value={stock}
            onChange={(event) =>
              setStock(event.target.value)
            }
            required
          />

          <Button type="submit" fullWidth>
            {initialProduct
              ? "Save Changes"
              : "Add Product"}
          </Button>

          {onCancel && (
            <Button
              variant="outline"
              fullWidth
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
        </form>
      </CardContent>
    </Card>
  );
}