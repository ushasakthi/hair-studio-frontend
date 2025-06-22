import {
  Gender,
  Verification,
} from '../../../../core/enums/app-enums/user.enum';
import { DropDownModel } from '../../../../core/models/shared/dropdown.model';

export const genderOptions: DropDownModel[] = [
  { _id: Gender.MALE, name: Gender.MALE },
  { _id: Gender.FEMALE, name: Gender.FEMALE },
  { _id: Gender.OTHER, name: Gender.OTHER },
];

export const verificationOptions: DropDownModel[] = [
  { _id: Verification.NIC, name: Verification.NIC },
  { _id: Verification.PASSPORT, name: Verification.PASSPORT },
];
