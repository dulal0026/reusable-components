import Input from "@/components/ui/Input";


export default function InputPage() {
    return (
        <div>
            <Input
                label="Product Name"
                placeholder="Enter product name"
            />

            <Input
                label="Email Address"
                type="email"
                placeholder="Enter email"
            />

            <Input
                label="Password"
                type="password"
                helperText="Minimum 8 characters"
            />

            <Input
                label="Mobile Number"
                defaultValue="01712"
                error="Please enter a valid mobile number."
            />

            <Input
                label="Product ID"
                defaultValue="PRD-1001"
                disabled
            />
        </div>
    )
}