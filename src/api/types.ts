export interface Rule {
  value?: boolean | number | string | null;
  error_message?: string;
}

export interface Rules {
  required?: Rule;
  min?: Rule;
  max?: Rule;
  regex?: Rule;
}

export interface SelectOption {
  key?: string;
  value?: string;
}

export interface Field {
  type?: string;
  label?: string;
  rules?: Rules;
  options?: SelectOption[];
}

export interface SchemaSection {
  title?: string;
  fields?: Field[];
}

export type SchemaData = SchemaSection[];
