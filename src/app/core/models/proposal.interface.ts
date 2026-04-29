export interface ProposalClient {
  name: string;
  email: string;
}

export interface ProposalCompany {
  name: string;
  logo: string;
}

export interface ProposalMeta {
  number: string;
  validityDays: number;
  currency: string;
  currencyCode: string;
  confirmMessage: string;
}

export interface ProposalService {
  id: number;
  icon: string;
  name: string;
  description: string;
  price: number;
  isRequired: boolean;
  isSelected: boolean;
}

export interface ProposalConfig {
  client: ProposalClient;
  company: ProposalCompany;
  proposal: ProposalMeta;
  services: ProposalService[];
}