import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroComponent } from '../../shared/hero/hero.component';
import { ServiceCardComponent, Service } from '../../shared/service-card/service-card.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, HeroComponent, ServiceCardComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services: Service[] = [
    {
      icon: '📊',
      title: 'Business Strategy',
      description: 'Develop comprehensive strategies that align with your business goals and market opportunities.'
    },
    {
      icon: '💻',
      title: 'Digital Transformation',
      description: 'Transform legacy systems and processes with modern digital solutions and cloud technologies.'
    },
    {
      icon: '📈',
      title: 'Data Analytics',
      description: 'Leverage data-driven insights to make informed decisions and drive business performance.'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Design, migrate, and manage secure, scalable cloud infrastructure tailored to your needs.'
    },
    {
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Protect your digital assets with comprehensive security assessments and implementation.'
    },
    {
      icon: '⚙️',
      title: 'Process Optimization',
      description: 'Streamline operations and improve efficiency through intelligent process automation.'
    },
    {
      icon: '🎯',
      title: 'Change Management',
      description: 'Navigate organizational change with proven methodologies and stakeholder engagement.'
    },
    {
      icon: '📱',
      title: 'Mobile Solutions',
      description: 'Build engaging mobile experiences that connect with your customers on any device.'
    }
  ];

  benefits = [
    {
      title: 'Expert Team',
      description: 'Access to seasoned professionals with deep industry expertise'
    },
    {
      title: 'Proven Results',
      description: 'Track record of successful project delivery and client satisfaction'
    },
    {
      title: 'Custom Solutions',
      description: 'Tailored approaches designed specifically for your business needs'
    },
    {
      title: 'Ongoing Support',
      description: '24/7 support and maintenance to ensure long-term success'
    }
  ];
}
