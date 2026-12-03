import type { ReactNode } from 'react';

export type Option<T extends string = string> = {
  id?: T;
  value?: T;
  label: string;
  name?: string;
  disabled?: boolean;
};

export function optionValue<T extends string>(option: Option<T>): T {
  return (option.value ?? option.id ?? option.name ?? option.label) as T;
}

export function Field(props: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{props.label}</span>
      {props.children}
    </label>
  );
}

export function SelectField<T extends string>(props: {
  label: string;
  value: T;
  options: ReadonlyArray<Option<T>>;
  onChange: (value: T) => void;
}) {
  return (
    <Field label={props.label}>
      <select value={props.value} onChange={(event) => props.onChange(event.target.value as T)}>
        {props.options.map((option) => {
          const value = optionValue(option);
          return (
            <option key={value} value={value} disabled={option.disabled}>
              {option.label || option.name}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

export function OptionCardGroup<T extends string>(props: {
  label: string;
  value: T;
  options: ReadonlyArray<Option<T> & { desc?: string }>;
  onChange: (value: T) => void;
}) {
  return (
    <section className="option-section">
      <span className="option-section-title">{props.label}</span>
      <div className="option-card-list">
        {props.options.map((option) => {
          const value = optionValue(option);
          return (
            <button className={`option-card ${props.value === value ? 'active' : ''}`} type="button" key={value} onClick={() => props.onChange(value)}>
              <strong>{option.label}</strong>
              {option.desc && <span>{option.desc}</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function ChipGroup(props: {
  label: string;
  values: string[];
  options: readonly string[];
  onChange: (values: string[]) => void;
  multi?: boolean;
}) {
  const toggle = (option: string) => {
    if (!props.multi) {
      props.onChange([option]);
      return;
    }
    props.onChange(props.values.includes(option) ? props.values.filter((item) => item !== option) : [...props.values, option]);
  };
  return (
    <section className="chip-section">
      <span className="option-section-title">{props.label}</span>
      <div className="chip-list">
        {props.options.map((option) => (
          <button className={`choice-chip ${props.values.includes(option) ? 'active' : ''}`} type="button" key={option} onClick={() => toggle(option)}>
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}

