import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/hero/hero.component';
import { ContactFormComponent } from '../../shared/contact-form/contact-form.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, HeroComponent, ContactFormComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'hello@corporatepro.com',
      link: 'mailto:hello@corporatepro.com'
    },
    {
      icon: '📞',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'San Francisco, CA',
      link: null
    }
  ];

  offices = [
    {
      city: 'San Francisco',
      address: '123 Market Street, Suite 400',
      country: 'United States'
    },
    {
      city: 'London',
      address: '45 Finsbury Square',
      country: 'United Kingdom'
    },
    {
      city: 'Singapore',
      address: '8 Marina Boulevard, #12-01',
      country: 'Singapore'
    }
  ];
}
