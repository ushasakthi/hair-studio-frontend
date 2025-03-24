export interface GetServiceModel {
  id: string;
  serviceCode: string;
  serviceName: string;
  servicePrice: number;
  status: boolean;
}

export interface CreateServiceModel {
  serviceName: string;
  servicePrice: number;
}

export interface EditServiceModel {
  serviceName: string;
  servicePrice: number;
}
