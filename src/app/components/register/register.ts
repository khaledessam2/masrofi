import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Registration } from '../../models';
import { CardThemeService } from '../../services/card-theme.service';
import { SignupCounterService } from '../../services/signup-counter.service';
import { RegistrationService } from '../../services/registration.service';
import { Reveal } from '../../shared/directives/reveal';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, Reveal, Icon],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  protected theme = inject(CardThemeService);
  private registration = inject(RegistrationService);
  private counter = inject(SignupCounterService);
  private fb = inject(FormBuilder).nonNullable;

  protected form = this.fb.group({
    parentName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s-]{8,15}$/)]],
    kid1: ['', Validators.required],
    kid2: [''],
    jobTitle: ['', Validators.required],
    school: ['', Validators.required],
    address: ['', Validators.required],
  });
  protected submitted = signal(false);
  protected sending = signal(false);
  protected done = signal<string | null>(null);
  protected failed = signal(false);

  protected bad(name: keyof Registration) {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || this.submitted());
  }

  protected submit() {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      document.querySelector<HTMLElement>('app-register .invalid')?.focus();
      return;
    }
    this.sending.set(true);
    this.failed.set(false);
    this.registration.register(this.form.getRawValue()).subscribe({
      next: (r) => {
        this.sending.set(false);
        this.done.set(r.message);
        this.counter.increment();
      },
      error: (e) => {
        console.error(`EmailJS error: ${e?.status} - ${e?.text ?? e?.message ?? e}`);
        this.sending.set(false);
        this.failed.set(true);
      },
    });
  }

  protected reset() {
    this.form.reset();
    this.submitted.set(false);
    this.done.set(null);
  }
}
