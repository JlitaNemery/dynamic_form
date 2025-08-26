export const formatString = (str: string | undefined) => {
  return str?.toLowerCase().replace(/\s+/g, '_') || '';
};

export const formatFieldName = (
  sectionTitle: string | undefined,
  fieldLabel: string | undefined
) => {
  return `${formatString(sectionTitle)}_${formatString(fieldLabel)}`;
};
