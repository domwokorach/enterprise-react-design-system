import {
  Button as RacButton,
  Calendar as RacCalendar,
  CalendarCell,
  CalendarGrid,
  DateInput,
  DatePicker as RacDatePicker,
  DateSegment,
  Dialog,
  FieldError,
  Group,
  Heading,
  Label,
  Popover,
  Text,
  type DateValue,
} from 'react-aria-components';
import { parseDate } from '@internationalized/date';
import { cx } from '@/utils/cx';
import { Icon } from '@/icons/Icon';

/** ISO date string (`2026-03-14`) or `null`. The public API uses strings so consumers need no date library. */
type IsoDate = string | null;
const toValue = (v: IsoDate | undefined): DateValue | null | undefined => (v === undefined ? undefined : v === null ? null : parseDate(v));

function CalendarBody() {
  return (
    <>
      <div className="eds-calendar-header">
        <RacButton slot="previous" className="eds-calendar-nav" aria-label="Previous month">
          <Icon name="chevron-left" />
        </RacButton>
        <Heading className="eds-calendar-heading" />
        <RacButton slot="next" className="eds-calendar-nav" aria-label="Next month">
          <Icon name="chevron-right" />
        </RacButton>
      </div>
      <CalendarGrid className="eds-calendar-grid">{(date) => <CalendarCell date={date} className="eds-calendar-cell" />}</CalendarGrid>
    </>
  );
}

export interface CalendarProps {
  /** Accessible name for the calendar. */
  label: string;
  value?: IsoDate;
  defaultValue?: IsoDate;
  onChange?: (value: string) => void;
  min?: string;
  max?: string;
  disabled?: boolean;
  className?: string;
}

/** Month calendar with full keyboard support (arrows, Page Up/Down, Home/End) and localised weekday and month names. */
export function Calendar({ label, value, defaultValue, onChange, min, max, disabled, className }: CalendarProps) {
  const controlled = toValue(value);
  const initial = toValue(defaultValue);
  return (
    <RacCalendar
      aria-label={label}
      className={cx('eds-calendar', className)}
      {...(controlled !== undefined ? { value: controlled } : {})}
      {...(initial !== undefined && initial !== null ? { defaultValue: initial } : {})}
      {...(min ? { minValue: parseDate(min) } : {})}
      {...(max ? { maxValue: parseDate(max) } : {})}
      isDisabled={disabled}
      onChange={(d) => onChange?.(d.toString())}
    >
      <CalendarBody />
    </RacCalendar>
  );
}

export interface DatePickerProps extends Omit<CalendarProps, 'label'> {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  name?: string;
}

/** Date field (segmented, typeable) with a calendar popover. Value is an ISO `YYYY-MM-DD` string. */
export function DatePicker({ label, helperText, error, value, defaultValue, onChange, min, max, disabled, required, name, className }: DatePickerProps) {
  const controlled = toValue(value);
  const initial = toValue(defaultValue);
  return (
    <RacDatePicker
      className={cx('eds-field', 'eds-datepicker', className)}
      {...(controlled !== undefined ? { value: controlled } : {})}
      {...(initial !== undefined && initial !== null ? { defaultValue: initial } : {})}
      {...(min ? { minValue: parseDate(min) } : {})}
      {...(max ? { maxValue: parseDate(max) } : {})}
      isDisabled={disabled}
      isRequired={required}
      isInvalid={error ? true : undefined}
      name={name}
      onChange={(d) => onChange?.(d ? d.toString() : '')}
    >
      <Label className="eds-field-label">{label}</Label>
      <Group className="eds-control eds-datepicker-group">
        <DateInput className="eds-date-input">{(segment) => <DateSegment segment={segment} className="eds-date-segment" />}</DateInput>
        <RacButton className="eds-datepicker-button" aria-label={`Open ${label} calendar`}>
          <svg className="eds-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 5h16v16H4zM4 10h16M8 3v4m8-4v4" />
          </svg>
        </RacButton>
      </Group>
      {helperText && (
        <Text slot="description" className="eds-field-help">
          {helperText}
        </Text>
      )}
      <FieldError className="eds-field-error">{error}</FieldError>
      <Popover className="eds-aria-popover" offset={4}>
        <Dialog className="eds-calendar-dialog">
          <RacCalendar className="eds-calendar">
            <CalendarBody />
          </RacCalendar>
        </Dialog>
      </Popover>
    </RacDatePicker>
  );
}
