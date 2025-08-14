import { create } from 'zustand';
import { LicenseState, Domain, Restriction, Source } from '../types';
import { validateCurrentStep, validateField, validationRules, canNavigateToStep } from '../utils/validation';

export const useLicenseStore = create<LicenseState>((set, get) => ({
  // License configuration
  licenseType: 'OpenRAIL',
  artifacts: '',
  specification: {
    length: 0,
    data: false,
    application: false,
    model: false,
    sourcecode: false,
  },
  permissions: {
    derivatives: true,
    researchOnly: false,
  },
  projectInfo: {
    url: '',
    additionalInfo: '',
  },
  
  // Data from API
  domains: [],
  restrictions: [],
  sources: [],
  
  // Selected restrictions
  selectedDomains: [],
  selectedRestrictions: [],
  
  // UI state
  currentStep: 'setup',
  isDisclaimerOpen: true,
  agreed: false,
  named: false,
  picked: false,
  downloadReady: false,
  selectedFormat: '',
  
  // Validation state
  validation: {
    isValid: true,
    errors: {},
    touched: {},
  },
  
  // Actions
  setLicenseType: (type) => set((state) => {
    // Update permissions based on selected license type
    let newPermissions = { ...state.permissions };
    
    switch (type) {
      case 'OpenRAIL':
        newPermissions = { derivatives: true, researchOnly: false };
        break;
      case 'ResearchRAIL':
        newPermissions = { derivatives: true, researchOnly: true };
        break;
      case 'RAIL':
        newPermissions = { derivatives: false, researchOnly: false };
        break;
    }
    
    return {
      licenseType: type,
      permissions: newPermissions
    };
  }),
  
  setArtifacts: (artifacts) => set((state) => {
    const newState = { 
      artifacts, 
      named: artifacts.length > 0 
    };
    // Validate artifacts field
    const validation = validateField(artifacts, validationRules.artifacts);
    return {
      ...newState,
      validation: {
        ...state.validation,
        errors: {
          ...state.validation.errors,
          artifacts: validation.errors
        }
      }
    };
  }),
  
  updateSpecification: (key, value) => set((state) => {
    const newSpec = { ...state.specification, [key]: value };
    const length = Object.values(newSpec).filter(v => typeof v === 'boolean' && v).length;
    return {
      specification: { ...newSpec, length },
      picked: length > 0
    };
  }),
  
  updatePermissions: (key, value) => set((state) => {
    const newPermissions = { ...state.permissions, [key]: value };
    // Update license type based on permissions
    let licenseType = state.licenseType;
    
    if (newPermissions.derivatives && !newPermissions.researchOnly) {
      licenseType = 'OpenRAIL';
    } else if (newPermissions.researchOnly) {
      // ResearchRAIL allows derivatives but restricts to research only
      licenseType = 'ResearchRAIL';
    } else if (!newPermissions.derivatives && !newPermissions.researchOnly) {
      licenseType = 'RAIL';
    }
    // Handle edge case: !derivatives && researchOnly - this should default to ResearchRAIL
    // since research-only implies some form of usage restriction
    else if (!newPermissions.derivatives && newPermissions.researchOnly) {
      licenseType = 'ResearchRAIL';
    }
    
    return { 
      permissions: newPermissions,
      licenseType 
    };
  }),
  
  updateProjectInfo: (key, value) => set((state) => {
    const newProjectInfo = { ...state.projectInfo, [key]: value };
    
    // Validate the updated field
    let fieldValidation = { errors: [] as string[] };
    if (key === 'url' && value) {
      fieldValidation = validateField(value, validationRules.projectUrl);
    } else if (key === 'additionalInfo' && value) {
      fieldValidation = validateField(value, validationRules.additionalInfo);
    }
    
    return {
      projectInfo: newProjectInfo,
      validation: {
        ...state.validation,
        errors: {
          ...state.validation.errors,
          [`project${key.charAt(0).toUpperCase()}${key.slice(1)}`]: fieldValidation.errors
        }
      }
    };
  }),
  
  // Data actions
  setDomains: (domains) => set({ domains }),
  setRestrictions: (restrictions) => set({ restrictions }),
  setSources: (sources) => set({ sources }),
  
  // Selection actions
  toggleDomain: (domain) => set((state) => {
    const isSelected = state.selectedDomains.find(d => d.id === domain.id);
    const selectedDomains = isSelected 
      ? state.selectedDomains.filter(d => d.id !== domain.id)
      : [...state.selectedDomains, domain];
    return { selectedDomains };
  }),
  
  toggleRestriction: (restriction) => set((state) => {
    const isSelected = state.selectedRestrictions.find(r => r.id === restriction.id);
    const selectedRestrictions = isSelected
      ? state.selectedRestrictions.filter(r => r.id !== restriction.id)
      : [...state.selectedRestrictions, restriction];
    return { selectedRestrictions };
  }),
  
  // UI actions
  setCurrentStep: (step) => set({ currentStep: step }),
  setDisclaimerOpen: (open) => set({ isDisclaimerOpen: open }),
  setAgreed: (agreed) => set({ agreed }),
  setNamed: (named) => set({ named }),
  setPicked: (picked) => set({ picked }),
  setDownloadReady: (ready) => set({ downloadReady: ready }),
  setSelectedFormat: (format) => set({ selectedFormat: format }),
  
  // Navigation
  nextStep: () => set((state) => {
    // Validate current step before advancing
    const stepValidation = validateCurrentStep(state);
    if (!stepValidation.isValid) {
      // Update validation state to show errors
      return {
        validation: {
          isValid: stepValidation.isValid,
          errors: Object.fromEntries(
            Object.entries(stepValidation.fields).map(([key, field]) => [key, field.errors])
          ),
          touched: {
            ...state.validation.touched,
            // Mark all fields in current step as touched
            ...Object.keys(stepValidation.fields).reduce((acc, key) => ({ ...acc, [key]: true }), {})
          }
        }
      };
    }
    
    const steps = ['setup', 'customize', 'finish'] as const;
    const currentIndex = steps.indexOf(state.currentStep);
    const nextIndex = Math.min(currentIndex + 1, steps.length - 1);
    return { currentStep: steps[nextIndex] };
  }),
  
  previousStep: () => set((state) => {
    const steps = ['setup', 'customize', 'finish'] as const;
    const currentIndex = steps.indexOf(state.currentStep);
    const prevIndex = Math.max(currentIndex - 1, 0);
    return { currentStep: steps[prevIndex] };
  }),
  
  // Validation actions
  validateField: (fieldName) => set((state) => {
    let fieldValue;
    let rules;
    
    switch (fieldName) {
      case 'artifacts':
        fieldValue = state.artifacts;
        rules = validationRules.artifacts;
        break;
      case 'projectUrl':
        fieldValue = state.projectInfo.url;
        rules = validationRules.projectUrl;
        break;
      case 'additionalInfo':
        fieldValue = state.projectInfo.additionalInfo;
        rules = validationRules.additionalInfo;
        break;
      case 'specification':
        fieldValue = state.specification;
        rules = validationRules.specification;
        break;
      case 'restrictions':
        fieldValue = state.selectedRestrictions;
        rules = validationRules.restrictions;
        break;
      default:
        return {};
    }
    
    const validation = validateField(fieldValue, rules);
    return {
      validation: {
        ...state.validation,
        errors: {
          ...state.validation.errors,
          [fieldName]: validation.errors
        }
      }
    };
  }),
  
  setFieldTouched: (fieldName) => set((state) => ({
    validation: {
      ...state.validation,
      touched: {
        ...state.validation.touched,
        [fieldName]: true
      }
    }
  })),
  
  validateCurrentStep: () => {
    const state = get();
    const stepValidation = validateCurrentStep(state);
    
    set({
      validation: {
        isValid: stepValidation.isValid,
        errors: Object.fromEntries(
          Object.entries(stepValidation.fields).map(([key, field]) => [key, field.errors])
        ),
        touched: state.validation.touched
      }
    });
    
    return stepValidation.isValid;
  },
}));