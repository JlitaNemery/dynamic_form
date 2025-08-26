import { useState } from 'react';
import { useForm } from 'react-hook-form';

import type { SchemaData } from '@/api/types';
import { formatFieldName } from '@/utils/utils';

import type { FormData, ValidationRule } from './types';

export const useFormLogic = (schema: SchemaData) => {
  const [modalOpen, setModalOpen] = useState(false);

  const createValidationRules = (): Record<string, ValidationRule> => {
    const rules: Record<string, ValidationRule> = {};

    schema.forEach(section => {
      section.fields?.forEach(field => {
        const fieldName = formatFieldName(section.title, field.label);
        const fieldRules: ValidationRule = {};

        if (field.rules?.required?.value) {
          fieldRules.required = field.rules.required.error_message;
        }

        if (field.rules?.min?.value !== null && field.rules?.min?.value !== undefined) {
          if (field.type === 'input_number') {
            fieldRules.min = {
              value: +field.rules.min.value,
              message:
                field.rules.min.error_message?.replace(
                  '{{value}}',
                  field.rules.min.value.toString()
                ) || `Minimum value is ${field.rules.min.value}`
            };
          } else {
            fieldRules.minLength = {
              value: +field.rules.min.value,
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
              value: +field.rules.max.value,
              message:
                field.rules.max.error_message?.replace(
                  '{{value}}',
                  field.rules.max.value.toString()
                ) || `Maximum value is ${field.rules.max.value}`
            };
          } else {
            fieldRules.maxLength = {
              value: +field.rules.max.value,
              message:
                field.rules.max.error_message?.replace(
                  '{{value}}',
                  field.rules.max.value.toString()
                ) || `Maximum length is ${field.rules.max.value}`
            };
          }
        }

        if (field.rules?.regex?.value) {
          fieldRules.regex = {
            value: new RegExp(field.rules.regex.value as string),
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

  const formMethods = useForm<FormData>({
    mode: 'all',
    defaultValues: {}
  });

  const { reset } = formMethods;

  const onSubmit = () => {
    setModalOpen(true);
  };

  return {
    ...formMethods,
    validationRules,
    onSubmit,
    modalOpen,
    setModalOpen,
    reset
  };
};
