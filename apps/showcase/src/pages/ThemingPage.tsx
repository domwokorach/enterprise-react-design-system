import { Alert, Badge, Button, Card, CardBody, CardHeader, Checkbox, Progress, RadioButton, RadioGroup, Select, Switch, TextField, useMotion, useToast, type MotionPreference } from '@/index';
import { brandList } from '@/tokens';
import { PageHeader, Section } from '../components';
import { useTheme, type Density, type ThemePreference } from '../theme';

export function ThemingPage() {
  const { preference, setPreference, resolved, brand, setBrand, density, setDensity } = useTheme();
  const { preference: motionPref, setPreference: setMotionPref, reduced, paused, setPaused } = useMotion();
  const { toast } = useToast();
  return (
    <>
      <PageHeader title="Theme customisation" description="Colour theme, brand, density and motion are independent settings stored on this device. Everything below is the live component set." />
      <div className="lab-layout">
        <form className="lab-controls" aria-label="Appearance settings" onSubmit={(e) => e.preventDefault()}>
          <RadioGroup legend="Colour theme" name="theme" value={preference} onValueChange={(v) => setPreference(v as ThemePreference)}>
            <RadioButton value="system" label="System" />
            <RadioButton value="light" label="Light" />
            <RadioButton value="dark" label="Dark" />
          </RadioGroup>
          <Select
            label="Brand"
            options={brandList.map((b) => ({ value: b.id, label: b.label }))}
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            helperText="Overrides the accent only; contrast is verified for each brand in light and dark."
          />
          <RadioGroup legend="Density" name="density" value={density} onValueChange={(v) => setDensity(v as Density)}>
            <RadioButton value="comfortable" label="Comfortable" description="Default sizes" />
            <RadioButton value="compact" label="Compact" description="Smaller controls and spacing; targets stay at least 24 px" />
          </RadioGroup>
          <RadioGroup legend="Motion" name="motion" value={motionPref} onValueChange={(v) => setMotionPref(v as MotionPreference)}>
            <RadioButton value="system" label="Follow system" description={`The system currently asks for ${reduced ? 'reduced' : 'full'} motion.`} />
            <RadioButton value="reduced" label="Reduced" description="No travel or scaling; content cross-fades" />
            <RadioButton value="full" label="Full" description="Always animate" />
          </RadioGroup>
          <Switch label="Pause continuous animations" fullWidth checked={paused} onChange={setPaused} />
        </form>
        <div className="demo-stack">
          <Alert tone="info" title={`${resolved === 'dark' ? 'Dark' : 'Light'} theme, ${brandList.find((b) => b.id === brand)?.label ?? brand}, ${density}`}>
            The settings above apply to the whole portal immediately. Theme changes cross-fade unless motion is reduced.
          </Alert>
          <Card>
            <CardHeader title="Preview" subtitle="Representative controls" />
            <CardBody>
              <div className="demo-stack">
                <div className="demo-row">
                  <Button variant="primary">Primary</Button>
                  <Button>Secondary</Button>
                  <Button variant="subtle">Subtle</Button>
                  <Button variant="danger">Danger</Button>
                  <Button size="sm">Small</Button>
                  <Button size="lg">Large</Button>
                </div>
                <div className="demo-grid-2">
                  <TextField label="Workspace name" defaultValue="Acme" />
                  <TextField label="Email" error="Enter a valid email" defaultValue="nope" />
                </div>
                <div className="demo-row">
                  <Checkbox label="Remember me" defaultChecked />
                  <Switch label="Alerts" defaultChecked />
                  <Badge tone="info">New</Badge>
                  <Badge tone="positive" variant="solid">
                    Active
                  </Badge>
                </div>
                <Progress label="Setup" value={64} showValue />
                <div className="demo-row">
                  <Button onClick={() => toast({ tone: 'positive', title: 'Settings saved', description: 'Appearance updated.' })}>Show a toast</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
      <Section title="How it works" description="Set attributes on the document element; no JavaScript is required for brands, density or motion in CSS.">
        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <pre className="code-block" tabIndex={0} aria-label="Attributes">
          <code>{`<html data-theme="dark" data-brand="${brand}" data-density="${density}" data-motion="${motionPref === 'system' ? '(unset)' : motionPref}">`}</code>
        </pre>
      </Section>
    </>
  );
}
