import type { Product } from "@/data/products";

import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

interface AdminProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function AdminProductCard({
  product,
  onEdit,
  onDelete,
}: AdminProductCardProps) {
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>{product.name}</CardTitle>

          <Badge
            variant={
              product.stock > 0 ? "success" : "danger"
            }
          >
            {product.stock > 0
              ? "In Stock"
              : "Out of Stock"}
          </Badge>
        </div>

        <CardDescription>
          {product.category}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-2xl font-bold text-green-700">
          ৳{product.price.toLocaleString("en-BD")}
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Stock quantity: {product.stock}
        </p>
      </CardContent>

      <CardFooter className="justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onEdit(product)}
        >
          Edit
        </Button>

        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(product)}
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}