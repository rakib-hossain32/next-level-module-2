 



 const createArrayTupleWithGeneric =<X,Y> (param1:X, param2:Y)=>{
    return [param1, param2]
 }


 const result = createArrayTupleWithGeneric('Rakib',32)
 const result2 = createArrayTupleWithGeneric(22,32)



 const addStudent = <T> (studentInfo: T)=> {
    return {
        courseName : "Rakib",
        ...studentInfo
    }
 }

 const student ={
    id: 333,
    name: "rakib",
    role: 'user'
 }

 const student2 ={
    id:23,
    name: "rakib",
    role: 'admin',
    ai:true
 }

 const res = addStudent(student2)
 console.log(res)