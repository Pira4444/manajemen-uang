export default function Select({ children, ...props }) {
  return (
    <select {...props} style={{ marginRight: "5px" }}>
      {children}
    </select>
  );
}
