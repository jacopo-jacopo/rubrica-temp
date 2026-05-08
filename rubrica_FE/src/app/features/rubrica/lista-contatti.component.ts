import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ContactService } from '../../servizi/contact.service';
import { Contact } from '../../modelli/contact.model';

@Component({
  standalone: true,
  selector: 'app-lista-contatti',
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-contatti.component.html',
  styleUrls: ['./lista-contatti.component.css']
})
export class ListaContattiComponent implements OnInit {
  contatti: Contact[] = [];
  lettera: string = '';

  constructor(private contactService: ContactService) {}

  ngOnInit() {
    this.contactService.getContactsByUser().subscribe(contatti => {
      this.contatti = contatti;
    });
  }

  iniziali(): string[] {
    return [...new Set(this.contatti.map(c => c.surname[0].toUpperCase()))].sort();
  }

  selezionaLettera(event: Event, l: string) {
    event.preventDefault();
    this.lettera = l;
  }

  filtra(lettera: string): Contact[] {
    return this.contatti.filter(c => c.surname.toUpperCase().startsWith(lettera));
  }

  elimina(contactId: number) {
    this.contactService.deleteContact(contactId).subscribe(() => {
      this.contatti = this.contatti.filter(c => c.contactId !== contactId);
    });
  }
}
