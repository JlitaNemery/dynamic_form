import { useFormContext } from 'react-hook-form';

import { Button, DialogTitle, DialogContent, DialogActions, Typography } from '@mui/material';

import type { SchemaData } from '@/api/types';
import { formatFieldName } from '@/utils/utils';

import type { FormData } from '../form/types';
import {
  ModalDialog,
  ModalContent,
  ModalSection,
  ModalSectionTitle,
  ModalFieldContainer,
  ModalFieldLabel,
  ModalFieldValue,
  ModalDivider
} from './SubmitModalStyles';

interface SubmitModalProps {
  open: boolean;
  onClose: () => void;
  schema: SchemaData;
}

const SubmitModal = ({ open, onClose, schema }: SubmitModalProps) => {
  const { watch } = useFormContext<FormData>();
  const formData = watch();

  const getFieldValue = (fieldName: string) => {
    const value = formData[fieldName];
    if (value === undefined || value === '') {
      return 'Not provided';
    }
    return value;
  };

  return (
    <ModalDialog open={open} onClose={onClose}>
      <DialogTitle>
        <Typography variant="h6" component="h2">
          Form Submission Summary
        </Typography>
      </DialogTitle>
      <DialogContent>
        <ModalContent>
          {schema.map((section, sectionIndex) => (
            <ModalSection key={sectionIndex}>
              {section.title && <ModalSectionTitle variant="h6">{section.title}</ModalSectionTitle>}
              {section.fields?.map((field, fieldIndex) => {
                const fieldName = formatFieldName(section.title, field.label);
                const value = getFieldValue(fieldName);

                return (
                  <ModalFieldContainer key={fieldIndex}>
                    <ModalFieldLabel variant="subtitle2">{field.label}</ModalFieldLabel>
                    <ModalFieldValue variant="body1">{value}</ModalFieldValue>
                    {fieldIndex < (section.fields?.length || 0) - 1 && <ModalDivider />}
                  </ModalFieldContainer>
                );
              })}
            </ModalSection>
          ))}
        </ModalContent>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Close
        </Button>
      </DialogActions>
    </ModalDialog>
  );
};

export default SubmitModal;
