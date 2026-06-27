/**
 * userModel
 *
 * Single source of truth for the "User" record shape, the option lists for
 * the radio/dropdown controls, and the validation rules. Keeping this in
 * one module (rather than scattered across components) is what lets both
 * the Create form and the Edit form reuse identical rules — Open/Closed:
 * adding a new field means changing this file and the form, not every
 * place a user object is touched.
 */

export const GENDER_OPTIONS = [
  { value: 'Male', label: 'Male' },
  { value: 'Female', label: 'Female' },
  { value: 'Other', label: 'Other' },
];

export const DEPARTMENT_OPTIONS = [
  { value: 'Engineering', label: 'Engineering' },
  { value: 'Sales', label: 'Sales' },
  { value: 'Marketing', label: 'Marketing' },
  { value: 'Human Resources', label: 'Human Resources' },
  { value: 'Finance', label: 'Finance' },
];

export function createEmptyUser() {
  return {
    name: '',
    mobile: '',
    email: '',
    address: '',
    gender: GENDER_OPTIONS[0].value,
    department: DEPARTMENT_OPTIONS[0].value,
    isActive: true,
  };
}

const MOBILE_PATTERN = /^[0-9]{10}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates a user record and returns a map of field -> error message.
 * An empty object means the record is valid.
 */
export function validateUser(user) {
  const errors = {};

  if (!user.name || user.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!user.mobile || !MOBILE_PATTERN.test(user.mobile.trim())) {
    errors.mobile = 'Enter a valid 10-digit mobile number.';
  }

  if (!user.email || !EMAIL_PATTERN.test(user.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!user.address || user.address.trim().length < 5) {
    errors.address = 'Address must be at least 5 characters.';
  }

  if (!GENDER_OPTIONS.some((option) => option.value === user.gender)) {
    errors.gender = 'Select a gender.';
  }

  if (!DEPARTMENT_OPTIONS.some((option) => option.value === user.department)) {
    errors.department = 'Select a department.';
  }

  return errors;
}

export function isValidUser(user) {
  return Object.keys(validateUser(user)).length === 0;
}
