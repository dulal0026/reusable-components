"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="grid min-h-screen place-items-center">
      <Button
        variant="danger"
        onClick={() => setIsOpen(true)}
      >
        Delete Product
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete Product"
      >
        <p className="text-sm text-gray-600">
          Are you sure you want to delete this product?
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={() => setIsOpen(false)}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </main>
  );
}