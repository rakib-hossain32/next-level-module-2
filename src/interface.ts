type User = {
    name: string,
    age: number
}

const user1 : User={
    name: "rakib",
    age: 22
}

type IsAdmin = boolean

const isAdmin:IsAdmin = false

interface IUser {
    name: string,
    age: number,
}

interface IUserWithRole extends IUser{
    role: "admin" | "user"
}

const user2 : IUserWithRole={
    name: "rakib",
    age: 22,
    role: "admin"
}


// type alias

type Add = (num1: number, num2: number) => number

interface IAdd {
    (num1: number, num2: number) : number
}


interface IFriends {
    [index: number] : string
}


const friends:IFriends = ['rakib','shakib', 'arif']



const add : IAdd =(num1, num2) => num1 + num2