export interface Contact {
  contactId: number;
  userId: number;
  firstname: string;
  surname: string;
  email: string;
  address: string;
  city: string;
  phone: string;
  sex: 'M' | 'F';
  deleted: 'Y' | 'N';
}

