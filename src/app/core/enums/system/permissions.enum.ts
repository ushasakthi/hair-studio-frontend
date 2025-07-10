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

  // Service
  VIEW_SERVICE_LIST = 40,
  ADD_SERVICE = 41,
  EDIT_SERVICE = 42,
  ENABLE_DISABLE_SERVICE = 43,

  // Booking
  VIEW_BOOKING_LIST = 50,
  ADD_BOOKING = 51,
  EDIT_BOOKING = 52,
  VIEW_BOOKING_DETAILS = 53,
  UPDATE_BOOKING_STATUS = 54,
  RESCHEDILE_BOOKING = 55,

  // Invoice
  VIEW_INVOICE_LIST = 60,
  VIEW_INVOICE_DETAILS = 61,
  UPDATE_INVOICE_STATUS = 62,

  // Payment
  VIEW_PAYMENT_LIST = 70,
  VIEW_PAYMENT_DETAILS = 71,
  UPDATE_PAYMENT_STATUS = 72,

  // Reports
  BOOKING_SUMMARY_REPORT = 80,
  PAYMENT_COLLECTION_REPORT = 81,
}

// [Access]="[
//   [
//     UserAccessEnum.CUSTOMER,
//     UserAccessEnum.HAIR_DRESSER,
//     UserAccessEnum.ADMIN
//   ],
//   [1]
// ]"
