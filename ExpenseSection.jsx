import ExpenseForm from "../molecules/ExpenseForm";

export default function ExpenseSection({
  expenses,
  onAddExpense,
  onEdit,
  onDelete,
  editIndex,
  onCancelEdit
}) {
  return (
    <section>
      <ExpenseForm
        onAddExpense={onAddExpense}
        editData={editIndex !== null ? expenses[editIndex] : null}
        onCancelEdit={onCancelEdit}
      />

      <h3>Daftar Pengeluaran</h3>
      <ul>
        {expenses.map((item, index) => (
          <li key={index} style={{ marginBottom: "5px" }}>
            {item.name} - Rp {Number(item.amount).toLocaleString("id-ID")}
            <button
              onClick={() => onEdit(index)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(index)}
              style={{ marginLeft: "5px" }}
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
