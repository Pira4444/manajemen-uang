import FinanceItem from "../molecules/FinanceItem";

export default function FinanceSection({
  title,
  data,
  total,
  onEdit,
  onDelete
}) {
  return (
    <section className="section">
      <h3>{title}</h3>

      <ul className="list">
        {data.map((item, i) => (
          <FinanceItem
            key={i}
            item={item}
            onEdit={() => onEdit(item, i)}
            onDelete={() => onDelete(i)}
          />
        ))}
      </ul>

      <div className="total">
        Total: Rp {total.toLocaleString("id-ID")}
      </div>
    </section>
  );
}
