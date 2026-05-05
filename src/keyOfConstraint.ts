

type RichPeoples = {
    car: string;
    bike: string;
    cng: string;
}

type MyVehicle1 = "bike" | "car" | "cng"

type MyVehicle2 = keyof RichPeoples

const myVehicle: MyVehicle2 = "bike"

type User = {
    name: string;
    address: {
        city: string;
    }
}

const user: User = {
    name: "John",
    address: {
        city: "New York",
    }
}

const getPropertyFromObg = <X>(obj: X, key: keyof X) => { 
    return obj[key]
}

const result = getPropertyFromObg(user, "address")

const product = {
    name: "Laptop",
    price: 1000,
    category: "Electronics"
}

const result2 = getPropertyFromObg(product, "price")

console.log({result, result2})