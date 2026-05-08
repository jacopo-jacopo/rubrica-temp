import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../servizi/contact.service';
import { Contact } from '../../modelli/contact.model';

@Component({
  selector: 'app-form-contatto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-contatto.component.html',
  styleUrls: ['./form-contatto.component.css']
})
export class FormContattoComponent implements OnInit {
  contact: Partial<Contact> = {};
  modifica = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contactService: ContactService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.modifica = true;
      this.contactService.getContactById(+id).subscribe(c => {
        console.log("1>",c);
        this.contact = c;
      });
    }

  }

  salva() {
    const payload = this.contact as Contact;
    if (this.modifica && payload.contactId != null) {
      this.contactService.updateContact(payload.contactId, payload).subscribe(() => {
        this.router.navigate(['/rubrica']);
      });
    } else {
      this.contactService.addContact(payload).subscribe(() => {
        this.router.navigate(['/rubrica']);
      });
    }
  }

  annulla() {
    this.router.navigate(['/rubrica']);
  }

}
