export interface ICreateTicketDbInput {
  description: string;
  idClient: number;
  idOrder?: number;
  idDispatcher: number;
}