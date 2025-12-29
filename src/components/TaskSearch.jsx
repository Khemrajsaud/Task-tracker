export default function TaskSearch({ value, onChange }) {
  return (
    <input
      className="border p-2 w-full rounded-md"
      placeholder="Search tasks..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}
