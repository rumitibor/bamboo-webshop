import { ActivatedRoute, Router } from '@angular/router';
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.css'],
})
export class SignInComponent {
  public loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  get email(): AbstractControl | null {
    return this.loginForm.get('email');
  }

  get password(): AbstractControl | null {
    return this.loginForm.get('password');
  }

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {}

  public login() {
    this.authService.login(this.loginForm.value).subscribe();
  }

  public registration() {
    this.authService.registration(this.loginForm.value).subscribe();
    this.router.navigate(['registration']);
  }

  public loginWithGoogle() {
    this.authService.loginWithGoogle();
  }
}
