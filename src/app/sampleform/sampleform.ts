import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sampleform',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sampleform.html',
  styleUrls: ['./sampleform.css'],
})
export class Sampleform {
  nameInput = '';
  emailInput = '';
  passwordInput = '';
  addressInput = '';

  users: any[] = [];
  editIndex: number | null = null;
  errorMsg = '';

  add() {
    // validation
    if (
      !this.nameInput ||
      !this.emailInput ||
      !this.passwordInput ||
      !this.addressInput
    ) {
      this.errorMsg = 'Please fill all fields before adding.';
      return;
    }

    if (this.editIndex === null) {
      // ✅ ADD
      this.users.push({
        name: this.nameInput,
        email: this.emailInput,
        password: this.passwordInput,
        address: this.addressInput,
      });
    } else {
      // ✅ UPDATE (using index found by findIndex)
      this.users[this.editIndex] = {
        name: this.nameInput,
        email: this.emailInput,
        password: this.passwordInput,
        address: this.addressInput,
      };
      this.editIndex = null;
    }

    this.errorMsg = '';
    this.clearInputs();
  }

  // 🔥 EDIT using findIndex()
  edit(user: any) {
    this.editIndex = this.users.findIndex(
      u => u.name === user.name && u.email === user.email
    );

    if (this.editIndex === -1) return;

    this.nameInput = user.name;
    this.emailInput = user.email;
    this.passwordInput = user.password;
    this.addressInput = user.address;
  }

  delete(index: number) {
    this.users.splice(index, 1);
  }
  clearInputs() {
    this.nameInput = '';
    this.emailInput = '';
    this.passwordInput = '';
    this.addressInput = '';
  }
}
