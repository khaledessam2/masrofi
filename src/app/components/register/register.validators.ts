import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/** Letters of any language (Arabic included), separated by space, apostrophe, dot or hyphen. */
const NAME = /^[\p{L}\p{M}]+(?:[ '’.-]+[\p{L}\p{M}]+)*\.?$/u;
/** Egyptian mobile: 010 / 011 / 012 / 015, with or without the country code. */
const EG_MOBILE = /^(?:\+20|0020|0)1[0125]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.\p{L}{2,}$/u;

/** Catches random keyboard/bot strings such as "ejYaPHTMwGe" or "Yaslhzln". */
function looksRandom(value: string): boolean {
  return value.split(/[\s,،.'’-]+/).some(
    (word) =>
      (word.match(/\p{Ll}\p{Lu}/gu)?.length ?? 0) >= 2 ||
      /(\p{L})\1{3}/iu.test(word) ||
      /[bcdfghjklmnpqrstvwxz]{6}/i.test(word),
  );
}

/** Runs `check` on the trimmed value; empty values are reported as `required`. */
function text(check: (v: string) => ValidationErrors | null, optional = false): ValidatorFn {
  return (c: AbstractControl<string>) => {
    const v = (c.value ?? '').trim();
    if (!v) return optional ? null : { required: true };
    return check(v);
  };
}

const name = (v: string) =>
  v.length < 2 || v.length > 50 || !NAME.test(v) || looksRandom(v) ? { invalid: true } : null;

export const fullName = text((v) => name(v) ?? (v.split(/\s+/).length < 2 ? { fullName: true } : null));

export const childName = text(name);
export const optionalChildName = text(name, true);

export const egyptianMobile = text((v) => (EG_MOBILE.test(v.replace(/[\s-]/g, '')) ? null : { invalid: true }));

export const email = text((v) => (v.length <= 100 && EMAIL.test(v) ? null : { invalid: true }));

/** Job title and school: must contain at least two letters, digits and punctuation allowed. */
export const label = text((v) =>
  v.length > 80 || (v.match(/\p{L}/gu)?.length ?? 0) < 2 || /[<>{}]|https?:|www\./i.test(v) || looksRandom(v)
    ? { invalid: true }
    : null,
);

export const address = text((v) =>
  v.length < 10 || v.length > 200 || v.split(/[\s,،-]+/).filter(Boolean).length < 2 ||
  !/\p{L}/u.test(v) || /[<>{}]|https?:|www\./i.test(v) || looksRandom(v)
    ? { invalid: true }
    : null,
);
