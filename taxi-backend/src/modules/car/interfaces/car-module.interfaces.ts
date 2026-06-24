export interface ICreateCarDbInput {
  color: string;
  licensePlate: string;
  carStatus: string;
  idDriver: number;
  idCarType: number;
}

export interface IUpdateGeopositionDbInput {
  idCar: number;
  latitude: number;
  longitude: number;
}
