import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../shared/hero/hero.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, HeroComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  values = [
    {
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering quality that exceeds expectations.'
    },
    {
      title: 'Innovation',
      description: 'We embrace innovation and leverage cutting-edge technologies to solve complex challenges.'
    },
    {
      title: 'Integrity',
      description: 'We conduct business with honesty, transparency, and unwavering ethical standards.'
    },
    {
      title: 'Collaboration',
      description: 'We believe in the power of partnership and work closely with clients to achieve success.'
    }
  ];

  team = [
    {
      name: 'Sarah Johnson',
      role: 'Chief Executive Officer',
      initials: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Chief Technology Officer',
      initials: 'MC'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Chief Strategy Officer',
      initials: 'ER'
    },
    {
      name: 'David Kim',
      role: 'Chief Operations Officer',
      initials: 'DK'
    }
  ];
}
