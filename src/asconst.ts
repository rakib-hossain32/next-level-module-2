//as const assertion

const UserRoles = {
  Admin: "ADMIN",
  User: "User",
  Guest: "Guest",
} as const;

const isPermission = (role: typeof UserRoles[keyof typeof UserRoles]) => {
  if (role === UserRoles.Admin || role === UserRoles.User) {
    return true;
  } else return false;
};
console.log(isPermission(UserRoles.User));