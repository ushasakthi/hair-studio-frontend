export enum fPermissions {
  //!--> User management module...........................................|
  // Users
  VIEW_USERS_LIST = 1,
  ADD_USER = 2,
  EDIT_USER = 3,
  VIEW_USER_DETAILS = 4,
  ENABLE_DISABLE_USER = 5,

  //!--> Staff management module...........................................|
  // Staffs
  VIEW_STAFF_LIST = 11,
  ADD_STAFF = 12,
  EDIT_STAFF = 13,
  VIEW_STAFF_DETAILS = 14,
  ENABLE_DISABLE_STAFF = 15,
  ADD_STAFF_SERVICE = 16,
  ENABLE_DISABLE_STAFF_SERVICE = 17,

  // Customer
  VIEW_CUSTOMER_LIST = 21,
  ADD_CUSTOMER = 22,
  EDIT_CUSTOMER = 23,
  VIEW_CUSTOMER_DETAILS = 24,
  ENABLE_DISABLE_CUSTOMER = 25,

  // UsersRoles
  VIEW_USER_ROLES_LIST = 30,
  VIEW_USER_ROLE_DETAILS = 31,
  MANAGE_PERMISSION = 32,
}

// [Access]="[
//   [
//     UserAccessEnum.CUSTOMER,
//     UserAccessEnum.HAIR_DRESSER,
//     UserAccessEnum.ADMIN
//   ],
//   [1]
// ]"
