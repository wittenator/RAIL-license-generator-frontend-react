export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean;
  message: string;
}

export interface FieldValidation {
  isValid: boolean;
  errors: string[];
}

export interface FormValidation {
  isValid: boolean;
  fields: Record<string, FieldValidation>;
}

// Validation rules for form fields
export const validationRules = {
  artifacts: {
    required: true,
    minLength: 1,
    maxLength: 200,
    message: 'Licensed artifacts name is required and must be between 1-200 characters'
  } as ValidationRule,
  
  projectUrl: {
    required: false,
    pattern: /^(https?:\/\/|git@).*$/,
    message: 'Project URL must start with http://, https://, or git@'
  } as ValidationRule,
  
  additionalInfo: {
    required: false,
    maxLength: 1000,
    message: 'Additional information must be less than 1000 characters'
  } as ValidationRule,
  
  specification: {
    custom: (spec: any) => {
      return Object.values(spec).filter(v => typeof v === 'boolean' && v).length > 0;
    },
    message: 'At least one artifact type (Application, Model, or Source Code) must be selected'
  } as ValidationRule,
  
  restrictions: {
    custom: (restrictions: any[]) => restrictions.length > 0,
    message: 'At least one restriction must be selected'
  } as ValidationRule,
};

// Validate a single field against its rules
export function validateField(value: any, rules: ValidationRule): FieldValidation {
  const errors: string[] = [];

  // Required validation
  if (rules.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
    errors.push(rules.message);
    return { isValid: false, errors };
  }

  // Skip other validations if field is empty and not required
  if (!rules.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
    return { isValid: true, errors: [] };
  }

  // String validations
  if (typeof value === 'string') {
    // Min length validation
    if (rules.minLength && value.trim().length < rules.minLength) {
      errors.push(rules.message);
    }

    // Max length validation
    if (rules.maxLength && value.trim().length > rules.maxLength) {
      errors.push(rules.message);
    }

    // Pattern validation
    if (rules.pattern && !rules.pattern.test(value)) {
      errors.push(rules.message);
    }
  }

  // Custom validation
  if (rules.custom && !rules.custom(value)) {
    errors.push(rules.message);
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Validate entire form state
export function validateLicenseForm(state: any): FormValidation {
  const fields: Record<string, FieldValidation> = {};

  // Validate artifacts
  fields.artifacts = validateField(state.artifacts, validationRules.artifacts);

  // Validate project URL if provided
  if (state.projectInfo.url) {
    fields.projectUrl = validateField(state.projectInfo.url, validationRules.projectUrl);
  }

  // Validate additional info if provided
  if (state.projectInfo.additionalInfo) {
    fields.additionalInfo = validateField(state.projectInfo.additionalInfo, validationRules.additionalInfo);
  }

  // Validate specification (at least one artifact type selected)
  fields.specification = validateField(state.specification, validationRules.specification);

  // Validate restrictions (only if we're past setup step)
  if (state.currentStep === 'customize' || state.currentStep === 'finish') {
    fields.restrictions = validateField(state.selectedRestrictions, validationRules.restrictions);
  }

  // Form is valid if all fields are valid
  const isValid = Object.values(fields).every(field => field.isValid);

  return { isValid, fields };
}

// Get step-specific validation
export function validateCurrentStep(state: any): FormValidation {
  const fields: Record<string, FieldValidation> = {};

  switch (state.currentStep) {
    case 'setup':
      // Validate required fields for setup step
      fields.artifacts = validateField(state.artifacts, validationRules.artifacts);
      fields.specification = validateField(state.specification, validationRules.specification);
      
      // Validate optional project info if provided
      if (state.projectInfo.url) {
        fields.projectUrl = validateField(state.projectInfo.url, validationRules.projectUrl);
      }
      if (state.projectInfo.additionalInfo) {
        fields.additionalInfo = validateField(state.projectInfo.additionalInfo, validationRules.additionalInfo);
      }
      break;
      
    case 'customize':
      // Previous step validations plus restrictions
      const setupValidation = validateCurrentStep({ ...state, currentStep: 'setup' });
      Object.assign(fields, setupValidation.fields);
      fields.restrictions = validateField(state.selectedRestrictions, validationRules.restrictions);
      break;
      
    case 'finish':
      // All previous validations
      const allValidation = validateLicenseForm(state);
      Object.assign(fields, allValidation.fields);
      break;
  }

  const isValid = Object.values(fields).every(field => field.isValid);
  return { isValid, fields };
}

// Utility to check if navigation to next step should be allowed
export function canNavigateToStep(state: any, targetStep: string): boolean {
  const currentStepIndex = ['setup', 'customize', 'finish'].indexOf(state.currentStep);
  const targetStepIndex = ['setup', 'customize', 'finish'].indexOf(targetStep);
  
  // Always allow going backwards
  if (targetStepIndex <= currentStepIndex) {
    return true;
  }
  
  // For forward navigation, validate current step
  const validation = validateCurrentStep(state);
  return validation.isValid;
}