export interface User {
    userId: number;
    username: string;
    password: string;
    firstname: string;
    surname: string;
    deleted: 'Y' | 'N';
  }
  