import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sampleform',
  imports: [FormsModule],
  templateUrl: './sampleform.html',
  styleUrl: './sampleform.css',
})
export class Sampleform {
  // Input signals
  nameInput = signal('');
  emailInput = signal('');
  passwordInput = signal('');
  addressInput = signal('');

  // Display signals
  nameDisplay = signal('');
  emailDisplay = signal('');
  passwordDisplay = signal('');
  addressDisplay = signal('');

  add() {
    // Copy input signals to display signals
    this.nameDisplay.set(this.nameInput());
    this.emailDisplay.set(this.emailInput());
    this.passwordDisplay.set(this.passwordInput());
    this.addressDisplay.set(this.addressInput());
  }

  delete() {
    // Clear all signals
    this.nameInput.set('');
    this.emailInput.set('');
    this.passwordInput.set('');
    this.addressInput.set('');

    this.nameDisplay.set('');
    this.emailDisplay.set('');
    this.passwordDisplay.set('');
    this.addressDisplay.set('');
  }

}
