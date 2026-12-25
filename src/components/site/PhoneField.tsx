import PhoneInputModule from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

// the package is CommonJS: depending on the bundler the component arrives directly or under .default
const PhoneInput = ((PhoneInputModule as unknown as { default?: typeof PhoneInputModule }).default ?? PhoneInputModule) as typeof PhoneInputModule;

interface Props {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
}

export function PhoneField({ id, value, onChange, onBlur, error }: Props) {
  return (
    <div className="field">
      <label className="label" htmlFor={id}>Phone</label>
      <PhoneInput
        country="in"
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        inputClass="input"
        inputProps={{ id, name: "phone", autoComplete: "tel", "aria-invalid": !!error, "aria-describedby": `${id}-error` }}
      />
      <p className="field-error" id={`${id}-error`}>{error}</p>
    </div>
  );
}
