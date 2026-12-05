import { Table, type TableColumn } from '@/index';
import { PageHeader, Section } from '../components';
import { publicComponents, type InventoryComponent } from '../inventory.generated';

const interactive = publicComponents.filter((c) => c.aria.length > 0 || c.keyboard);
const columns: TableColumn<InventoryComponent>[] = [
  { key: 'name', header: 'Component', rowHeader: true, sortable: true },
  { key: 'category', header: 'Category', sortable: true },
  { key: 'aria', header: 'Roles and ARIA set in source', cell: (c) => (c.aria.length ? c.aria.map((a) => <code key={a}>{a} </code>) : 'Native semantics only') },
  { key: 'keyboard', header: 'Custom key handling', cell: (c) => (c.keyboard ? 'Yes' : 'Native behaviour') },
];

export function AccessibilityPage() {
  return (
    <>
      <PageHeader title="Accessibility" description="The target is WCAG 2.2 AA. It is a target, not a conformance claim: manual screen-reader testing is still outstanding." />
      <Section id="built-in" title="Built in">
        <ul className="reading">
          <li>
            Native elements first (<code>button</code>, <code>dialog</code>, <code>fieldset</code>, <code>table</code>), ARIA only where no native element fits.
          </li>
          <li>
            Required names: fields need a <code>label</code>, <code>IconButton</code> needs a <code>label</code>, tables need a <code>caption</code>.
          </li>
          <li>Visible focus ring on every interactive element, at least 3:1 against all surfaces.</li>
          <li>Semantic colour pairs checked in both themes when tokens are built.</li>
          <li>
            Reduced motion: follows <code>prefers-reduced-motion</code>, the <code>MotionProvider</code> setting or <code>data-motion=&quot;reduced&quot;</code>. Motion never carries essential
            information.
          </li>
          <li>Forced-colours rules for switch, tabs, buttons, menus and pagination.</li>
        </ul>
      </Section>
      <Section id="by-component" title="By component" description="Read from each component's source by npm run audit:exports. Use it to see which components manage ARIA or keys themselves.">
        <Table caption="Accessibility surface by component" captionHidden dense columns={columns} rows={interactive} getRowKey={(c) => c.name} />
      </Section>
      <Section id="authoring" title="Authoring rules">
        <ul className="reading">
          <li>Do not use a placeholder as a label, and do not put essential information in a tooltip.</li>
          <li>
            Pick heading levels from the document structure, using <code>headingLevel</code> or <code>Typography as=</code>.
          </li>
          <li>
            Use live-region components (<code>Alert</code>, <code>Message announce</code>, <code>Toast</code>) only for messages that follow a user action.
          </li>
          <li>
            Decorative icons omit <code>label</code>. Meaningful icons set it.
          </li>
        </ul>
      </Section>
    </>
  );
}
