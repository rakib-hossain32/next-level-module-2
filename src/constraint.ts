// constraint : strict rules deya

interface IStudent {id: number, name: string, class: string}

 const addStudent = <T extends IStudent> (studentInfo: T)=> {
    return {
        courseName : "Rakib",
        ...studentInfo
    }
 }

 const student ={
    id: 333,
    name: "rakib",
    role: 'user',
    class: 'four'
 }

 const student2 ={
    id:23,
    name: "rakib",
    role: 'admin',
    ai:true,
    class: 'two'
 }

 const res = addStudent(student)