export interface bookingModel {
  customerId: string;
  bookingDate: string;
  staffId: string;
  serviceId: string;
  slotId: string;
}

export interface filterAvailableSlotModel {
  staffId: string;
  selectedDate: string;
}
