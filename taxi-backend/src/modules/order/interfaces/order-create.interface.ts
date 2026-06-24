export interface ICreateOrderDbInput {
  idClient: number;
  idTariff: number;
  idDriver: number | null;
  createdBy: string;
  distance: number;
  basePrice: number;
  finalPrice: number;
  waitingFine: number;
  departurePoint: string;
  destinationPoint: string;
  status: string;
  carStatus: string;
}
