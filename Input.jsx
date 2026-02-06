export default function Input({ type = "text", value, onChange, placeholder }) {
  return (
    <input
      className="input"
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      required
    />
  );
}
