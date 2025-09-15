import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  // Form models
  loginEmail: string = '';
  loginPassword: string = '';

  signupName: string = '';
  signupEmail: string = '';
  signupPassword: string = '';

  onLoginSubmit() {
    console.log('Login:', this.loginEmail, this.loginPassword);
    alert('Login submitted!');
  }

  onSignupSubmit() {
    console.log('Signup:', this.signupName, this.signupEmail, this.signupPassword);
    alert('Signup submitted!');
  }
}
