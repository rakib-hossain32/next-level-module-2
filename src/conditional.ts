// conditional type : je type condition er upore nirvor kore

type A = null
type B = undefined

type C = A extends B ? string : number


type User = {
    name: string;
    age: number;
    isAdmin: boolean;
}

type CheckUser<T> = T extends keyof User ? string : number

type UserNameType = CheckUser<"age">

