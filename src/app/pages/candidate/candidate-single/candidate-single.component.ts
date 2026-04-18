import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CANDIDATE_DATA } from '../data/candidate.mock';

@Component({
  selector: 'app-candidate-single',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './candidate-single.component.html',
  styleUrls: ['./candidate-single.component.css'],
})
export class CandidateSingleComponent implements OnInit {
  candidate = CANDIDATE_DATA;

  contactForm = {
    name: '',
    email: '',
    message: '',
  };

  activeTab: 'about' | 'experience' | 'skills' = 'about';
  mobileMenuOpen = false;

  ngOnInit(): void {}

  formatDate(dateStr: string | null): string {
    if (!dateStr) return 'Present';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  }

  formatSalary(amount: number): string {
    if (amount >= 100000) {
      return '₹' + (amount / 100000).toFixed(1) + ' LPA';
    }
    return '₹' + amount.toLocaleString('en-IN');
  }

  getDuration(start: string, end: string | null): string {
    const startDate = new Date(start);
    const endDate = end ? new Date(end) : new Date();
    const months =
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth());
    const years = Math.floor(months / 12);
    const rem = months % 12;
    if (years === 0) return `${rem}m`;
    if (rem === 0) return `${years}y`;
    return `${years}y ${rem}m`;
  }

  sendMessage(): void {
    console.log('Contact form submitted:', this.contactForm);
    alert('Message sent successfully!');
    this.contactForm = { name: '', email: '', message: '' };
  }

  downloadCV(): void {
    console.log('Downloading CV...');
  }

  setTab(tab: 'about' | 'experience' | 'skills'): void {
    this.activeTab = tab;
  }

  get initials(): string {
    return this.candidate.personal_information.full_name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  }

  get availabilityTags(): string[] {
    const pref = this.candidate.professional_snapshot.work_preference;
    const emp = this.candidate.professional_snapshot.desired_employment;
    return [pref, emp, 'Open to Offers'];
  }
}
