// ===== File: servizi/contact.service.ts =====
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SessionService } from './session.service';
import { Contact } from '../modelli/contact.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private usersUrl = 'http://localhost:3000/api/users';
  private contactsUrl = 'http://localhost:3000/api/contacts';

  constructor(private http: HttpClient, private session: SessionService) { }

  getContactsByUser(): Observable<Contact[]> {
    const loggedUser = this.session.getLoggedUser();
    if (loggedUser) {
      const userId = loggedUser.userId;
      return this.http.get<Contact[]>(`${this.usersUrl}/${userId}/contacts?deleted=N`);
    } else throw new Error("Accesso alla Rubrica senza utente loggato");
  }

  getContactById(id: number): Observable<Contact> {
    return this.http.get<Contact>(`${this.contactsUrl}/${id}`);
  }

  addContact(contact: Omit<Contact, 'id'>): Observable<Contact> {
    const loggedUser = this.session.getLoggedUser();
    if (loggedUser) {
      return this.http.post<Contact>(this.contactsUrl, {
        ...contact,
        userId: loggedUser.userId
      });
    } else throw new Error("Accesso alla Rubrica senza utente loggato");
  }

  updateContact(id: number, contact: Contact): Observable<Contact> {
    return this.http.put<Contact>(`${this.contactsUrl}/${id}`, {
      ...contact
    });
  }

  deleteContact(id: number): Observable<void> {
    return this.http.delete<void>(`${this.contactsUrl}/${id}`);
  }
}
