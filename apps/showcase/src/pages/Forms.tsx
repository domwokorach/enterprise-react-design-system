import { useRef, useState, type FormEvent } from 'react';
import { Alert, Button, Checkbox, Message, RadioButton, RadioGroup, Select, Switch, TextArea, TextField } from '@/index';
import { PageHeader } from '../components';

interface Values {
  name: string;
  email: string;
  role: string;
  plan: string;
  message: string;
  terms: boolean;
  newsletter: boolean;
}
type Errors = Partial<Record<keyof Values, string>>;

const initial: Values = { name: '', email: '', role: '', plan: '', message: '', terms: false, newsletter: true };
const labels: Record<string, string> = { name: 'Full name', email: 'Email address', role: 'Role', plan: 'Plan', message: 'Message', terms: 'Terms' };

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Enter your full name.';
  if (!v.email.trim()) e.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Enter an email address in the correct format, like name@example.com.';
  if (!v.role) e.role = 'Select a role.';
  if (!v.plan) e.plan = 'Choose a plan.';
  if (v.message.length > 200) e.message = `Message must be 200 characters or fewer. You have ${v.message.length - 200} too many.`;
  if (!v.terms) e.terms = 'Accept the terms to continue.';
  return e;
}

export function FormsPage() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const set = <K extends keyof Values>(k: K, v: Values[K]) => setValues((cur) => ({ ...cur, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setSubmitted(Object.keys(found).length === 0);
    if (Object.keys(found).length > 0) requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const onBlurValidate = (k: keyof Values) => setErrors((cur) => ({ ...cur, [k]: validate(values)[k] }));
  const errorEntries = Object.entries(errors).filter(([, m]) => m) as [keyof Values, string][];
  const focusField = (k: string) => (ev: React.MouseEvent) => {
    ev.preventDefault();
    const el = document.querySelector<HTMLElement>(`[name="${k}"]`) ?? document.querySelector<HTMLElement>(`[data-field="${k}"] input`);
    el?.focus();
  };

  return (
    <>
      <PageHeader title="Forms" description="Validation runs on submit and when a field loses focus. Errors are linked to their fields and summarised at the top." />
      <form noValidate onSubmit={onSubmit} aria-label="Contact request" className="form-demo">
        <div ref={summaryRef} tabIndex={-1} className="error-summary" aria-labelledby={errorEntries.length ? 'error-summary-title' : undefined} role={errorEntries.length ? 'alert' : undefined}>
          {errorEntries.length > 0 && (
            <Message tone="negative" heading={<span id="error-summary-title">There {errorEntries.length === 1 ? 'is 1 problem' : `are ${errorEntries.length} problems`} with your submission</span>}>
              <ul className="error-list">
                {errorEntries.map(([k, m]) => (
                  <li key={k}>
                    <a href={`#field-${k}`} onClick={focusField(k)}>
                      {labels[k]}: {m}
                    </a>
                  </li>
                ))}
              </ul>
            </Message>
          )}
        </div>
        {submitted && (
          <Alert tone="positive" title="Request sent">
            Thanks {values.name}, we will reply to {values.email}.
          </Alert>
        )}
        <TextField
          label="Full name"
          name="name"
          id="field-name"
          autoComplete="name"
          required
          value={values.name}
          error={errors.name}
          onChange={(e) => set('name', e.target.value)}
          onBlur={() => onBlurValidate('name')}
        />
        <TextField
          label="Email address"
          name="email"
          id="field-email"
          type="email"
          autoComplete="email"
          required
          helperText="We will only use this to reply."
          value={values.email}
          error={errors.email}
          onChange={(e) => set('email', e.target.value)}
          onBlur={() => onBlurValidate('email')}
        />
        <Select
          label="Role"
          name="role"
          id="field-role"
          required
          placeholder="Choose a role"
          options={[
            { value: 'designer', label: 'Designer' },
            { value: 'engineer', label: 'Engineer' },
            { value: 'pm', label: 'Product manager' },
          ]}
          value={values.role}
          error={errors.role}
          onChange={(e) => set('role', e.target.value)}
          onBlur={() => onBlurValidate('role')}
        />
        <div data-field="plan" id="field-plan">
          <RadioGroup
            legend="Plan"
            name="plan"
            required
            value={values.plan}
            error={errors.plan}
            onValueChange={(v) => {
              set('plan', v);
              setErrors((c) => ({ ...c, plan: undefined }));
            }}
          >
            <RadioButton value="free" label="Free" description="Up to 3 projects" />
            <RadioButton value="team" label="Team" description="Unlimited projects" />
          </RadioGroup>
        </div>
        <TextArea
          label="Message"
          name="message"
          id="field-message"
          helperText={`${values.message.length}/200 characters`}
          value={values.message}
          error={errors.message}
          onChange={(e) => set('message', e.target.value)}
          onBlur={() => onBlurValidate('message')}
        />
        <Switch label="Send me product updates" checked={values.newsletter} onChange={(v) => set('newsletter', v)} />
        <Checkbox
          label="I accept the terms"
          name="terms"
          id="field-terms"
          checked={values.terms}
          error={errors.terms}
          onChange={(e) => {
            set('terms', e.target.checked);
            if (e.target.checked) setErrors((c) => ({ ...c, terms: undefined }));
          }}
        />
        <div className="form-actions">
          <Button type="submit" variant="primary">
            Send request
          </Button>
          <Button
            type="reset"
            onClick={() => {
              setValues(initial);
              setErrors({});
              setSubmitted(false);
            }}
          >
            Reset
          </Button>
        </div>
      </form>
    </>
  );
}
