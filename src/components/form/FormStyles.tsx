import {
  Paper,
  Typography,
  Button,
  Box,
  Container,
  Stack,
  TextField,
  Select,
  FormControl
} from '@mui/material';
import { styled } from '@mui/material/styles';

export const FormContainer = styled(Container)({
  maxWidth: 'sm',
  height: '100%'
});

export const FormWrapper = styled(Box)(({ theme }) => ({
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(4)
}));

export const FormPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  boxShadow: theme.shadows[3]
}));

export const SectionWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(4)
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  fontWeight: 600
}));

export const SubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  width: '100%',
  fontSize: '1.1rem',
  padding: theme.spacing(1.5)
}));

export const RequiredFieldsNote = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
  display: 'block',
  textAlign: 'center'
}));

export const RequiredFieldsStack = styled(Stack)({
  alignItems: 'flex-start'
});

export const StyledTextField = styled(TextField)({
  width: '100%',
  height: '76px'
});

export const StyledFormControl = styled(FormControl)({
  width: '100%',
  height: '76px'
});

export const StyledSelect = styled(Select)({
  width: '100%'
});

export const FieldWrapper = styled('div')({
  marginBottom: '16px'
});
