export interface Domain {
  id: number;
  name: string;
  description?: string;
}

export interface Restriction {
  id: number;
  domain: number;
  title: string;
  description: string;
  source: number;
}

export interface Source {
  id: number;
  name: string;
}

export interface Specification {
  length: number;
  data: boolean;
  application: boolean;
  model: boolean;
  sourcecode: boolean;
}

export interface Permissions {
  derivatives: boolean;
  researchOnly: boolean;
}

export interface ProjectInfo {
  url: string;
  additionalInfo: string;
}

export interface ValidationState {
  isValid: boolean;
  errors: Record<string, string[]>;
  touched: Record<string, boolean>;
}

export interface LicenseState {
  // License configuration
  licenseType: 'OpenRAIL' | 'ResearchRAIL' | 'RAIL';
  artifacts: string;
  specification: Specification;
  permissions: Permissions;
  projectInfo: ProjectInfo;
  
  // Data from API
  domains: Domain[];
  restrictions: Restriction[];
  sources: Source[];
  
  // Selected restrictions
  selectedDomains: Domain[];
  selectedRestrictions: Restriction[];
  
  // UI state
  currentStep: 'setup' | 'customize' | 'finish';
  isDisclaimerOpen: boolean;
  agreed: boolean;
  named: boolean;
  picked: boolean;
  downloadReady: boolean;
  
  // Export options
  selectedFormat: 'markdown' | 'plain' | 'latex' | '';
  
  // Validation state
  validation: ValidationState;
  
  // Actions
  setLicenseType: (type: 'OpenRAIL' | 'ResearchRAIL' | 'RAIL') => void;
  setArtifacts: (artifacts: string) => void;
  updateSpecification: (key: keyof Omit<Specification, 'length'>, value: boolean) => void;
  updatePermissions: (key: keyof Permissions, value: boolean) => void;
  updateProjectInfo: (key: keyof ProjectInfo, value: string) => void;
  
  // Data actions
  setDomains: (domains: Domain[]) => void;
  setRestrictions: (restrictions: Restriction[]) => void;
  setSources: (sources: Source[]) => void;
  
  // Selection actions
  toggleDomain: (domain: Domain) => void;
  toggleRestriction: (restriction: Restriction) => void;
  
  // UI actions
  setCurrentStep: (step: 'setup' | 'customize' | 'finish') => void;
  setDisclaimerOpen: (open: boolean) => void;
  setAgreed: (agreed: boolean) => void;
  setNamed: (named: boolean) => void;
  setPicked: (picked: boolean) => void;
  setDownloadReady: (ready: boolean) => void;
  setSelectedFormat: (format: 'markdown' | 'plain' | 'latex' | '') => void;
  
  // Navigation
  nextStep: () => void;
  previousStep: () => void;
  
  // Validation actions
  validateField: (fieldName: string) => void;
  setFieldTouched: (fieldName: string) => void;
  validateCurrentStep: () => boolean;
}