import { ComboBox as RacComboBox, FieldError, Input, Label, ListBox, ListBoxItem, Popover, Text, Button as RacButton, type Key } from 'react-aria-components';
import { cx } from '@/utils/cx';
import { Icon } from '@/icons/Icon';

export interface ComboBoxOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface ComboBoxProps {
  label: string;
  options: ComboBoxOption[];
  helperText?: string;
  /** Error message. Presence marks the field invalid. */
  error?: string;
  placeholder?: string;
  /** Selected option id (controlled). `null` clears the selection. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (id: string | null) => void;
  /** Allow free text that is not in `options`. */
  allowsCustomValue?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Text shown when the filter matches nothing. */
  emptyLabel?: string;
  name?: string;
  className?: string;
}

/**
 * Filterable select (WAI-ARIA combobox with a listbox popup), built on React Aria Components:
 * type to filter, Arrow keys to move, Enter to choose, Escape to close; the popup flips and stays in the viewport.
 */
export function ComboBox({
  label,
  options,
  helperText,
  error,
  placeholder,
  value,
  defaultValue,
  onChange,
  allowsCustomValue,
  disabled,
  required,
  emptyLabel = 'No results',
  name,
  className,
}: ComboBoxProps) {
  const selection = (v: string | null | undefined) => (v === undefined ? {} : { selectedKey: v });
  return (
    <RacComboBox
      className={cx('eds-field', 'eds-combobox', className)}
      {...selection(value)}
      {...(defaultValue !== undefined ? { defaultSelectedKey: defaultValue } : {})}
      onSelectionChange={(key: Key | null) => onChange?.(key === null ? null : String(key))}
      allowsCustomValue={allowsCustomValue}
      isDisabled={disabled}
      isRequired={required}
      isInvalid={error ? true : undefined}
      name={name}
      menuTrigger="focus"
      allowsEmptyCollection
    >
      <Label className="eds-field-label">{label}</Label>
      <div className="eds-select-wrap">
        <Input className="eds-control eds-select" placeholder={placeholder} />
        <RacButton className="eds-combobox-button" aria-label={`Show ${label} options`}>
          <Icon name="chevron-down" />
        </RacButton>
      </div>
      {helperText && (
        <Text slot="description" className="eds-field-help">
          {helperText}
        </Text>
      )}
      <FieldError className="eds-field-error">{error}</FieldError>
      <Popover className="eds-aria-popover" offset={4}>
        <ListBox className="eds-menu eds-listbox" items={options} renderEmptyState={() => <div className="eds-listbox-empty">{emptyLabel}</div>}>
          {(o) => (
            <ListBoxItem id={o.id} textValue={o.label} isDisabled={o.disabled} className="eds-menu-item eds-listbox-item">
              {o.label}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </RacComboBox>
  );
}
