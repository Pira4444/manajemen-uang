import Button from "../atoms/Button";

export default function FinanceItem({ item, onEdit, onDelete }) {
  if (!item) return null; 

  return (
    <li className="item">
      <div>
        <div className="item-name">{item.name}</div>
        <div className="item-date">
          {new Date(item.date).toLocaleDateString("id-ID")}
        </div>
      </div>

      <div className="item-right">
        <span className="amount">
          Rp {Number(item.amount).toLocaleString("id-ID")}
        </span>

        <div className="actions">
          <Button variant="edit" onClick={onEdit}>Edit</Button>
          <Button variant="delete" onClick={onDelete}>Hapus</Button>
        </div>
      </div>
    </li>
  );
}
