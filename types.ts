export enum Step {
  Email,
  PersonalInfo,
  Payment,
  Confirmation,
}

export interface UserData {
  email: string;
  fullName: string;
  age: string;
  dob: string;
}

export interface StepInfo {
  id: Step;
  title: string;
}

export interface ReceiptData {
  transactionId: string;
  paymentDate: string;
  amount: string;
  status: 'Aprovado' | 'Pendente pelo Administrador';
  description: string;
}