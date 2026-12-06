import { render } from '@testing-library/react';
import { describe, it } from 'vitest';
import { expectNoAxeViolations } from '@tests/fixtures/axe';
import { Button, IconButton, Switch, TextField } from '@/components';

describe('forms accessibility (axe-core, jsdom)', () => {
  it('has no violations for a composed form', async () => {
    const { container } = render(
      <form aria-label="Profile">
        <TextField label="Name" helperText="As on your ID" />
        <TextField label="Email" error="Enter a valid email" />
        <Switch label="Email me updates" />
        <Button variant="primary" type="submit">
          Save
        </Button>
        <IconButton icon="search" label="Search" />
      </form>,
    );
    await expectNoAxeViolations(container);
  });
});
