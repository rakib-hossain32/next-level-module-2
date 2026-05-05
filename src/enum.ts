
// type UserRoles = 'Admin' | 'User' | 'Guest';


// const isPermission = (role: UserRoles) => {
//     if (role === "Admin" || role === 'User') {
//         return true
//     }else return false
// }


// console.log(isPermission('user'))


enum UserRoles {
    Admin = 'Admin',
    User = 'User',
    Guest = 'Guest'
}

const isPermission = (role: UserRoles) => { 
    if(role === UserRoles.Admin || role === UserRoles.User) {
        return true
    }    else return false
}
console.log(isPermission(UserRoles.User))
