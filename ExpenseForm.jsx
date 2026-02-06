import Input from "../atoms/Input";
import Button from "../atoms/Button";

export default function FinanceForm({
  name,
  amount,
  date,
  type,
  editMode,
  onNameChange,
  onAmountChange,
  onDateChange,
  onTypeChange,
  onSubmit,
  onCancel
}) {
  return (
    <form className="form" onSubmit={onSubmit}>
      <Input placeholder="Nama transaksi" value={name} onChange={onNameChange} />

      <Input
        type="number"
        placeholder="Jumlah"
        value={amount}
        onChange={onAmountChange}
      />

      <Input type="date" value={date} onChange={onDateChange} />

      <select className="select" value={type} onChange={onTypeChange}>
        <option value="income">Pemasukan</option>
        <option value="expense">Pengeluaran</option>
      </select>

      <div className="form-actions">
        <Button type="submit" variant="primary">
          {editMode ? "Simpan" : "Tambah"}
        </Button>

        {editMode && (
          <Button variant="cancel" onClick={onCancel}>
            Batal
          </Button>
        )}
      </div>
    </form>
  );
}
