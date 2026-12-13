export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export interface ContactFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  location?: string;
  preferredDate?: string;
  message: string;
  _honey?: string;
}

