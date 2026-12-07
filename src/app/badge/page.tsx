import Badge from "@/components/ui/Badge";

const stock = 0;


export default function BadgePage() {
  return (
    <main className="flex flex-wrap items-center gap-2 p-4">
      <Badge variant="success">Active</Badge>
      <Badge variant="danger">Failed</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="info">New</Badge>
      <Badge>Draft</Badge>
      <Badge variant={stock > 0 ? "success" : "danger"}>
        {stock > 0 ? "In Stock" : "Out of Stock"}
      </Badge>
    </main>
  );
}
