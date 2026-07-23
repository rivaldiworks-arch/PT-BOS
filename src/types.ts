export interface CompanyInfo {
  name: string;
  shortName: string;
  established: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  city: string;
  province: string;
  descriptionShort: string;
  descriptionFull: string[];
}

export interface LegalData {
  nib: string;
  akta: string;
  aktaDate: string;
  skKemenkumham: string;
  npwp: string;
  siupKbli: string;
  businessForm: string;
  compliancePrinciples: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  badge?: string;
  types?: { code: string; name: string; desc: string }[];
  highlights?: string[];
}

export interface CargoItem {
  id: string;
  name: string;
  code: string;
  description: string;
  clients: string[];
  iconName: string;
  properties: string[];
}

export interface WorkflowStep {
  step: number;
  code: string;
  title: string;
  description: string;
  detail: string;
}

export interface VisionPillar {
  title: string;
  subtitle: string;
  points: string[];
}

export interface QuoteInquiry {
  clientName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceType: string;
  cargoType: string;
  charterType: string;
  loadingPort: string;
  dischargePort: string;
  estimatedQuantity: string;
  laycanDate: string;
  notes: string;
}
