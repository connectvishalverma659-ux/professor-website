export interface QueryFormData {
  name: string;
  email: string;
  contactNumber: string;
  subject: string;
  query: string;
}

export interface ValidationResult {
  success: boolean;
  errors: Partial<Record<keyof QueryFormData, string>>;
}

export function validateQuery(data: unknown): ValidationResult {

  const errors: Partial<Record<keyof QueryFormData, string>> = {};

  // Check whether data is an object
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return {
      success: false,
      errors: {
        name: "Invalid form submission",
      },
    };
  }

  const formData = data as Record<string, unknown>;

  // Name validation
  if (
    typeof formData.name !== "string" ||
    !formData.name.trim()
  ) {
    errors.name = "Name is required";
  }

  // Email validation
  if (
    typeof formData.email !== "string" ||
    !formData.email.trim()
  ) {
    errors.email = "Email address is required";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
  ) {
    errors.email = "Enter a valid email address";
  }

  // Contact number validation
  if (
    typeof formData.contactNumber !== "string" ||
    !formData.contactNumber.trim()
  ) {
    errors.contactNumber = "Contact number is required";
  } else if (
    !/^[6-9]\d{9}$/.test(formData.contactNumber.trim())
  ) {
    errors.contactNumber = "Enter a valid 10-digit mobile number";
  }

  // Subject validation
  if (
    typeof formData.subject !== "string" ||
    !formData.subject.trim()
  ) {
    errors.subject = "Subject is required";
  }

  // Query validation
  if (
    typeof formData.query !== "string" ||
    !formData.query.trim()
  ) {
    errors.query = "Query is required";
  }

  return {
    success: Object.keys(errors).length === 0,
    errors,
  };
}