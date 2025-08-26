import { lazy, Suspense } from 'react';
import { FormProvider } from 'react-hook-form';

import { CircularProgress } from '@mui/material';

import type { SchemaData } from '@/api/types';
import { formatFieldName } from '@/utils/utils';

import FormField from './FormField';
import {
  FormContainer,
  FormWrapper,
  FormPaper,
  SectionWrapper,
  SectionTitle,
  SubmitButton,
  RequiredFieldsNote,
  RequiredFieldsStack
} from './FormStyles';
import { useFormLogic } from './useFormLogic';

const LazySubmitModal = lazy(() => import('@/components/modals/SubmitModal'));

interface FormProps {
  schema: SchemaData;
}

const Form = ({ schema }: FormProps) => {
  const formLogic = useFormLogic(schema);
  const {
    control,
    handleSubmit,
    formState: { isValid, isDirty },
    validationRules,
    onSubmit,
    modalOpen,
    setModalOpen,
    reset
  } = formLogic;

  return (
    <FormProvider {...formLogic}>
      <FormContainer>
        <FormWrapper>
          <FormPaper>
            <form onSubmit={handleSubmit(onSubmit)}>
              {schema.map((section, sectionIndex) => (
                <SectionWrapper key={sectionIndex}>
                  {section.title && <SectionTitle variant="h5">{section.title}</SectionTitle>}
                  {section.fields?.map((field, fieldIndex) => {
                    const fieldName = formatFieldName(section.title, field.label);
                    return (
                      <FormField
                        key={fieldIndex}
                        field={field}
                        control={control}
                        name={fieldName}
                        rules={validationRules[fieldName]}
                      />
                    );
                  })}
                </SectionWrapper>
              ))}
              <SubmitButton
                type="submit"
                variant="contained"
                size="large"
                disabled={!isValid || !isDirty}
              >
                Submit
              </SubmitButton>
              <RequiredFieldsStack>
                <RequiredFieldsNote variant="caption" color="text.secondary">
                  * Required fields
                </RequiredFieldsNote>
              </RequiredFieldsStack>
            </form>
          </FormPaper>
        </FormWrapper>
        <Suspense fallback={<CircularProgress />}>
          {modalOpen && (
            <LazySubmitModal
              open
              onClose={() => {
                setModalOpen(false);
                reset();
              }}
              schema={schema}
            />
          )}
        </Suspense>
      </FormContainer>
    </FormProvider>
  );
};

export default Form;
