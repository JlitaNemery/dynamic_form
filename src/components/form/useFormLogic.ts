import { useState } from 'react';
import { useForm } from 'react-hook-form';
import type { Control, FieldErrors, UseFormHandleSubmit } from 'react-hook-form';

import type { SchemaData } from '@/api/types';

import type { FormData, ValidationRule } from './types';

interface UseFormLogicReturn {
  control: Control<FormData>;
  handleSubmit: UseFormHandleSubmit<FormData>;
  errors: FieldErrors<FormData>;
  isValid: boolean;
  isDirty: boolean;
  validationRules: Record<string, ValidationRule>;
  onSubmit: (data: FormData) => void;
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  submittedData: FormData | null;
  resetForm: () => void;
}

export const useFormLogic = (schema: SchemaData): UseFormLogicReturn => {
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const createValidationRules = (): Record<string, ValidationRule> => {
    const rules: Record<string, ValidationRule> = {};

    schema.forEach(section => {
      section.fields?.forEach(field => {
        const fieldName = `${section.title?.toLowerCase().replace(/\s+/g, '_')}_${field.label?.toLowerCase().replace(/\s+/g, '_')}`;
        const fieldRules: ValidationRule = {};

        if (field.rules?.required?.value) {
          fieldRules.required = field.rules.required.error_message || 'This field is required';
        }

        if (field.rules?.min?.value !== null && field.rules?.min?.value !== undefined) {
          if (field.type === 'input_number') {
            fieldRules.min = {
              value: field.rules.min.value,
              message:
                field.rules.min.error_message?.replace(
                  '{{value}}',
                  field.rules.min.value.toString()
                ) || `Minimum value is ${field.rules.min.value}`
            };
          } else {
            fieldRules.minLength = {
              value: field.rules.min.value,
              message:
                field.rules.min.error_message?.replace(
                  '{{value}}',
                  field.rules.min.value.toString()
                ) || `Minimum length is ${field.rules.min.value}`
            };
          }
        }

        if (field.rules?.max?.value !== null && field.rules?.max?.value !== undefined) {
          if (field.type === 'input_number') {
            fieldRules.max = {
              value: field.rules.max.value,
              message:
                field.rules.max.error_message?.replace(
                  '{{value}}',
                  field.rules.max.value.toString()
                ) || `Maximum value is ${field.rules.max.value}`
            };
          } else {
            fieldRules.maxLength = {
              value: field.rules.max.value,
              message:
                field.rules.max.error_message?.replace(
                  '{{value}}',
                  field.rules.max.value.toString()
                ) || `Maximum length is ${field.rules.max.value}`
            };
          }
        }

        if (field.rules?.regex?.value) {
          fieldRules.pattern = {
            value: new RegExp(field.rules.regex.value),
            message: field.rules.regex.error_message || 'Invalid format'
          };
        }

        if (Object.keys(fieldRules).length > 0) {
          rules[fieldName] = fieldRules;
        }
      });
    });

    return rules;
  };

  const validationRules = createValidationRules();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isDirty }
  } = useForm<FormData>({
    mode: 'all',
    defaultValues: {}
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    setSubmittedData(data);
    setModalOpen(true);
  };

  const resetForm = () => {
    reset();
    setSubmittedData(null);
  };

  return {
    control,
    handleSubmit,
    errors,
    isValid,
    isDirty,
    validationRules,
    onSubmit,
    modalOpen,
    setModalOpen,
    submittedData,
    resetForm
  };
};
