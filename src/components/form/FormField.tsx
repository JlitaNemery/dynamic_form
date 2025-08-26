import { useController, type Control } from 'react-hook-form';

import { Clear as ClearIcon } from '@mui/icons-material';
import { MenuItem, InputLabel, FormHelperText, IconButton, InputAdornment } from '@mui/material';

import type { Field } from '@/api/types';

import { StyledTextField, StyledFormControl, StyledSelect, FieldWrapper } from './FormStyles';
import type { FormData, ValidationRule } from './types';

interface FormFieldProps {
  field: Field;
  control: Control<FormData>;
  name: string;
  rules?: ValidationRule;
}

const ClearButton = ({ handleClear }: { handleClear: () => void }) => {
  return (
    <InputAdornment position="end">
      <IconButton aria-label="clear field" onClick={handleClear} edge="end" size="small">
        <ClearIcon />
      </IconButton>
    </InputAdornment>
  );
};

const FormField = ({ field, control, name, rules }: FormFieldProps) => {
  const {
    field: { onChange, value, onBlur },
    fieldState: { error }
  } = useController({
    name,
    control,
    rules
  });

  const handleClear = () => {
    onChange('');
  };

  const renderField = () => {
    switch (field.type) {
      case 'input':
        return (
          <StyledTextField
            label={field.rules?.required?.value ? `${field.label} *` : field.label}
            value={value || ''}
            onChange={onChange}
            onBlur={onBlur}
            error={!!error}
            helperText={error?.message}
            variant="outlined"
            size="medium"
            slotProps={{
              input: {
                endAdornment: value && <ClearButton handleClear={handleClear} />
              }
            }}
          />
        );

      case 'input_number':
        return (
          <StyledTextField
            type="number"
            label={field.rules?.required?.value ? `${field.label} *` : field.label}
            value={value || ''}
            onChange={onChange}
            onBlur={onBlur}
            error={!!error}
            helperText={error?.message}
            variant="outlined"
            size="medium"
            slotProps={{
              input: {
                endAdornment: value && <ClearButton handleClear={handleClear} />
              }
            }}
          />
        );

      case 'select':
        return (
          <StyledFormControl error={!!error}>
            <InputLabel>
              {field.rules?.required?.value ? `${field.label} *` : field.label}
            </InputLabel>
            <StyledSelect
              value={value || ''}
              onChange={onChange}
              onBlur={onBlur}
              label={field.rules?.required?.value ? `${field.label} *` : field.label}
              size="medium"
            >
              {field.options?.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  {option.key}
                </MenuItem>
              ))}
            </StyledSelect>
            {error && <FormHelperText>{error.message}</FormHelperText>}
          </StyledFormControl>
        );

      case 'textarea':
        return (
          <StyledTextField
            multiline
            rows={4}
            label={field.rules?.required?.value ? `${field.label} *` : field.label}
            value={value || ''}
            onChange={onChange}
            onBlur={onBlur}
            error={!!error}
            helperText={error?.message}
            variant="outlined"
            size="medium"
            sx={{ height: '145px' }}
            slotProps={{
              input: {
                endAdornment: value && <ClearButton handleClear={handleClear} />
              }
            }}
          />
        );

      default:
        return <div>Unsupported field type: {field.type}</div>;
    }
  };

  return <FieldWrapper>{renderField()}</FieldWrapper>;
};

export default FormField;
