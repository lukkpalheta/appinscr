import { Step, StepInfo } from './types';

export const STEPS: StepInfo[] = [
  { id: Step.Email, title: 'E-mail' },
  { id: Step.PersonalInfo, title: 'Informações Pessoais' },
  { id: Step.Payment, title: 'Pagamento' },
  { id: Step.Confirmation, title: 'Confirmação' },
];

/**
 * IMPORTANTE: Ação necessária
 * Cole aqui a sua chave PIX "Copia e Cola" gerada pelo seu banco.
 * Exemplo: 00020126...
 * Enquanto esta variável estiver vazia, um aviso será exibido na tela de pagamento.
 */
export const PIX_KEY: string = '00020126360014br.gov.bcb.pix0114+5591991332448520400005303986540550.005802BR5925Luciano De Oliveira Palhe6009Sao Paulo62290525REC68BB07012B8253734163496304318B'; 

export const INSCRIPTION_VALUE = 'R$ 50,00';