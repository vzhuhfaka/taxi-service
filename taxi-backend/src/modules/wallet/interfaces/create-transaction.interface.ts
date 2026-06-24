export interface ICreateTransactionDbInput {
  walletId: number;
  type: string;
  amount: number;
  description?: string;
}
