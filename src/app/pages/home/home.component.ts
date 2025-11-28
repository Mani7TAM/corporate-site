import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroComponent } from '../../shared/hero/hero.component';
import { ServiceCardComponent, Service } from '../../shared/service-card/service-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroComponent, ServiceCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  services: Service[] = [
    {
      icon: '📊',
      title: 'Business Strategy',
      description: 'Strategic consulting to help you navigate complex business challenges and achieve sustainable growth.'
    },
    {
      icon: '💻',
      title: 'Digital Transformation',
      description: 'Transform your business with cutting-edge digital solutions that drive efficiency and innovation.'
    },
    {
      icon: '📈',
      title: 'Data Analytics',
      description: 'Unlock insights from your data with advanced analytics and business intelligence solutions.'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services to modernize your technology stack.'
    }
  ];

  stats = [
    { value: '500+', label: 'Projects Completed' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Enterprise Clients' },
    { value: '24/7', label: 'Support Available' }
  ];
}
