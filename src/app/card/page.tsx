import Button from "@/components/ui/Button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";

export default function CardHome() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Product Details</CardTitle>

        <CardDescription>
          Manage your product information.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p>Premium Mango Tree</p>
        <p>Price: ৳850</p>
      </CardContent>

      <CardFooter>
        <Button>Save</Button>

        <Button variant="outline">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  );
}