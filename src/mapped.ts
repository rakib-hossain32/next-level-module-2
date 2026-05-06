
const arrOfNum: number[] = [2,5,8,7]

const arrayOfStrignUsingMap : string[] = arrOfNum.map((num) => num.toString())

console.log(arrayOfStrignUsingMap)

type AreaOfNumber = {
    height: number;
    width: number;
}


// type AreaOfString = {
//     height: string;
//     width: string;
// }

type Area<T> = {
[key in keyof T]: T[key]
}

const area1: Area<{ height: number, width: boolean }> = { 
    height: 22,
    width: false
}