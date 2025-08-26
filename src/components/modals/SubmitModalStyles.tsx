import { Dialog, Typography, Box, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';

export const ModalDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    maxWidth: 'md',
    width: '100%'
  }
}));

export const ModalContent = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2)
}));

export const ModalSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(3)
}));

export const ModalSectionTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  fontWeight: 600,
  color: theme.palette.primary.main
}));

export const ModalFieldContainer = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2)
}));

export const ModalFieldLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: theme.palette.text.secondary
}));

export const ModalFieldValue = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  wordBreak: 'break-word',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'break-word',
  maxWidth: '100%'
}));

export const ModalDivider = styled(Divider)(({ theme }) => ({
  marginTop: theme.spacing(2)
}));
