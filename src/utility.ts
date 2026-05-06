// utility type

type Product = {
    id: number,
    name: string;
    price: string;
    stock: number;
    color?: string;
}

type ProductSummary = Pick<Product, "id" | "color" | "price">

type ProductWithoutStock = Omit<Product, "stock">

type ReadOnlyProduct = Readonly<Product>
type PartialProduct = Partial<Product>
type RequiredProduct = Required<Product>


const emptyObj: Record<string, unknown> = {}

const product1 = {
    name: "Laptop",
}