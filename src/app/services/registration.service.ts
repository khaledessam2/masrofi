import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { Observable, from, map } from 'rxjs';
import { Registration, RegistrationResult } from '../models';

/** EmailJS credentials (dashboard.emailjs.com → Account / Email Services / Email Templates). */
const EMAILJS = {
  serviceId: 'service_xlbmmo4',
  templateId: 'template_kbptd8t',
  publicKey: 'Hmsi0NM1CYlsQZA1g',
};

@Injectable({ providedIn: 'root' })
export class RegistrationService {
  /**
   * Emails the registration via EmailJS. Template variables:
   * {{parent_name}} {{reply_to}} {{phone}} {{kid1}} {{kid2}} {{job_title}} {{school}} {{address}}
   */
  register(data: Registration): Observable<RegistrationResult> {
    const params = {
      parent_name: data.parentName,
      reply_to: data.email,
      phone: data.phone,
      kid1: data.kid1,
      kid2: data.kid2 || '—',
      job_title: data.jobTitle,
      school: data.school,
      address: data.address,
    };
    return from(
      emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, params, { publicKey: EMAILJS.publicKey }),
    ).pipe(map(() => ({ message: this.thanks(data) })));
  }

  private thanks(d: Registration) {
    const kids = [d.kid1, d.kid2].filter(Boolean).join(' & ');
    return `Thanks ${d.parentName}! ${kids} ${d.kid2 ? 'are' : 'is'} one step closer to their Masroofi card.`;
  }
}
