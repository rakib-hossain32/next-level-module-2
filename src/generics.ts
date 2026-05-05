// dynamically generalize


// type GenericArray = Array<string>
type GenericArray<T> = Array<T>

// const friends: string[] =['a', 'b', 'c', 'd']
// const friends: GenericArray =['a', 'b', 'c', 'd']
const friends: GenericArray<string> = ['a', 'b', 'c', 'd']

// const rollNumbers: number[] =[2, 4 ,8,5]
// const rollNumbers: GenericArray =[2, 4 ,8,5]
const rollNumbers: GenericArray<number> = [2, 4, 8, 5]

// const isEligibleList: boolean[] = [true, false,true]
// const isEligibleList: GenericArray = [true, false,true]
const isEligibleList: GenericArray<boolean> = [true, false, true]


type Coordinates<X, Y> = [X, Y]


const coordinates1: Coordinates<number, number> = [20, 30]
const coordinates2: Coordinates<string, string> = ['20', '30']



const userList: GenericArray<{name: string, age: number}> = [{
    name: "Rakib",
    age: 22,

}
    , {
    name: "hossain",
    age: 23,

}
]