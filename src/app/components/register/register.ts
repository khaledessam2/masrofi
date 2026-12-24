import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Registration } from '../../models';
import { CardThemeService } from '../../services/card-theme.service';
import { SignupCounterService } from '../../services/signup-counter.service';
import { RegistrationService } from '../../services/registration.service';
import { Reveal } from '../../shared/directives/reveal';
import { Icon } from '../../shared/icon/icon';
import * as v from './register.validators';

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
    parentName: ['', v.fullName],
    email: ['', v.email],
    phone: ['', v.egyptianMobile],
    kid1: ['', v.childName],
    kid2: ['', v.optionalChildName],
    jobTitle: ['', v.label],
    school: ['', v.label],
    address: ['', v.address],
  });
  /** Honeypot: hidden from people, so only bots fill it in. */
  protected trap = this.fb.control('');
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
    if (this.trap.value) {
      // Pretend it worked so the bot doesn't retry; nothing is emailed.
      this.done.set('Thanks! Your registration was received.');
      return;
    }
    this.sending.set(true);
    this.failed.set(false);
    const data = this.form.getRawValue();
    for (const key of Object.keys(data) as (keyof Registration)[]) data[key] = data[key].trim();
    this.registration.register(data).subscribe({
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
    this.trap.reset();
    this.submitted.set(false);
    this.done.set(null);
  }
}
