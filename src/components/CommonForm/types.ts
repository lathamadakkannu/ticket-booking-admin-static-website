
export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "number" | "date" | "time" | "select" | "textarea" | "switch";
  required?: boolean;
  placeholder?: string;
  options?: { label: string; value: string }[];
  inputProps?: Record<string, any>;
}

export interface CommonFormProps {
  open: boolean;
  title: string;
  fields: FormField[];
  onClose: () => void;
  onSubmit: (data: any) => void;
  initialValues?: Record<string, any>; 
  submitButtonText?: string; 
  cancelButtonText?: string; 
}