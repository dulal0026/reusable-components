"use client";

import { useState } from "react";

import { products as initialProducts,
  type Product
 } from "@/data/products";

import ProductCard from "@/components/ProductCard";
import ProductForm from "@/components/ProductForm";

import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";

export default function ComponentDemoPage() {
  // Inside ComponentDemoPage
const [products, setProducts] = useState<Product[]>(initialProducts);

const [nextId, setNextId] = useState(
  () => Math.max(0, ...initialProducts.map((product) => product.id)) + 1
);

  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [deletingProduct, setDeletingProduct] =
    useState<Product | null>(null);

  const inStockCount = products.filter(
    (product) => product.stock > 0
  ).length;

  function addProduct(
    product: Omit<Product, "id">
  ) {
    setProducts((previous) => [
      ...previous,
      {
        id: nextId,
        ...product,
      },
    ]);

    setNextId((previous) => previous + 1);
  }

  function updateProduct(
    updated: Omit<Product, "id">
  ) {
    if (!editingProduct) return;

    setProducts((previous) =>
      previous.map((product) =>
        product.id === editingProduct.id
          ? { ...product, ...updated }
          : product
      )
    );

    setEditingProduct(null);
  }

  function deleteProduct() {
    if (!deletingProduct) return;

    setProducts((previous) =>
      previous.filter(
        (product) => product.id !== deletingProduct.id
      )
    );

    setDeletingProduct(null);
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-900 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <h1 className="text-xl font-bold">
            Tree Shop
          </h1>

          <span className="text-sm">
            Admin Panel
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h2 className="text-3xl font-bold text-gray-900">
          Product Management
        </h2>

        <p className="mt-2 text-gray-500">
          Manage your products and inventory.
        </p>

        {/* Statistics */}

        <div className="mt-6 grid grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardDescription>
                Total Products
              </CardDescription>

              <CardTitle className="text-3xl">
                {products.length}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardDescription>
                In Stock
              </CardDescription>

              <CardTitle className="text-3xl text-green-700">
                {inStockCount}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Product Form and Product List */}

        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <ProductForm onSubmit={addProduct} />

          <section>
            <h2 className="mb-4 text-xl font-semibold text-gray-900">
              Product List
            </h2>

            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onEdit={setEditingProduct}
                  onDelete={setDeletingProduct}
                />
              ))}
            </div>

            {products.length === 0 && (
              <Card className="p-8 text-center text-gray-500">
                No products available.
              </Card>
            )}
          </section>
        </div>
      </main>

      {/* Edit Modal */}

      <Modal
        isOpen={editingProduct !== null}
        onClose={() => setEditingProduct(null)}
        title="Edit Product"
      >
        {editingProduct && (
          <ProductForm
            key={editingProduct.id}
            initialProduct={editingProduct}
            onSubmit={updateProduct}
            onCancel={() => setEditingProduct(null)}
          />
        )}
      </Modal>

      {/* Delete Modal */}

      <Modal
        isOpen={deletingProduct !== null}
        onClose={() => setDeletingProduct(null)}
        title="Delete Product"
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete{" "}
          <strong>{deletingProduct?.name}</strong>?
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setDeletingProduct(null)}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={deleteProduct}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}