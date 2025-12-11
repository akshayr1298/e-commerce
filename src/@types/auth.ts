export interface authInterface {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_no: string;
  userRole: 'admin' | 'customer' | 'vendor';
}

export interface authLoginDtoInterface {
  email: string;
  password: string;
}
