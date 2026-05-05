let a : any ;

a = "Rakib";

(a as number)


const kgToGMConverter = (input: string | number) : number | string | undefined => { 
    
if (typeof input === "number") {
    return input * 1000
} else if (typeof input === "string") {
    const [value, TK]= input.split(' ')
    return `type of string ${Number(value)* 1000} ${TK}`
}

 }

 const result1= kgToGMConverter(2) as number
 console.log({result1})
 const result2 =kgToGMConverter("2 Kg") as string
 console.log({result2})


 type CustomeError = {
    message: string
 }

 try {

 } catch (error) {
    console.log((error as CustomeError).message)
 }

 const user1 = {
    name: "Rakib",
    addrese: "Pancher",
    postCode: 7932
 }

 const user2 ={
    name: "Shakib",
    addrese: "Shibchar",

 }


//  let result = {...user1}
//   result = {...user2}
//  console.log(result)