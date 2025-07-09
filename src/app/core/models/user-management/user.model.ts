export interface SavedUserModel {
  userId: string;
  email: string;
  name: string;
  type: string;
  userType: string;
  permissions: any[];
}

export interface GetUserModel {
  id: string;
  userId: string;
  email: string;
  name: string;
  type: string;
  userType: string;
  mobile: string;
  dob: string;
  addessLine1: string;
  addressLine2: string;
  city: string;
  verificationType: string;
  verificationNumber: string;
  gender: string;
}

export interface CreateUserModel {
  name: string;
  email: string;
  mobile: string;
  userType: string;
  status: boolean;
  dob: string;
  addessLine1: string;
  addressLine2: string;
  city: string;
  verificationType: string;
  verificationNumber: string;
  gender: string;
}

export interface EditUserModel {
  name: string;
  mobile: string;
  dob: string;
  addessLine1: string;
  addressLine2: string;
  city: string;
  verificationType: string;
  verificationNumber: string;
  gender: string;
}

export interface RegisterUserModel {
  name: string;
  email: string;
  mobile: string;
  userType: string;
  addessLine1: string;
  city: string;
  verificationType: string;
  verificationNumber: string;
  gender: string;
  password: string;
  confirmPassword: string;
}
