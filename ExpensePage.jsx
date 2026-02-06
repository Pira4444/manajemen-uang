import { useState, useEffect } from "react";
import FinanceForm from "../molecules/FinanceForm";
import FinanceSection from "../organisms/FinanceSection";

export default function ExpensePage() {
  const [incomes, setIncomes] = useState(
    JSON.parse(localStorage.getItem("incomes")) || []
  );
  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || []
  );

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [type, setType] = useState("income");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("incomes", JSON.stringify(incomes));
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [incomes, expenses]);

  const totalIncome = incomes.reduce((t, i) => t + Number(i.amount), 0);
  const totalExpense = expenses.reduce((t, i) => t + Number(i.amount), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { name, amount, date };

    if (editIndex !== null) {
      type === "income"
        ? setIncomes(incomes.map((i, idx) => idx === editIndex ? data : i))
        : setExpenses(expenses.map((i, idx) => idx === editIndex ? data : i));
      setEditIndex(null);
    } else {
      type === "income"
        ? setIncomes([...incomes, data])
        : setExpenses([...expenses, data]);
    }

    setName("");
    setAmount("");
    setDate(new Date().toISOString().split("T")[0]);
    setType("income");
  };

  const handleEdit = (item, index, itemType) => {
    setName(item.name);
    setAmount(item.amount);
    setDate(item.date);
    setType(itemType);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1 className="title">Catatan Keuangan</h1>

      <FinanceForm
        name={name}
        amount={amount}
        date={date}
        type={type}
        editMode={editIndex !== null}
        onNameChange={(e) => setName(e.target.value)}
        onAmountChange={(e) => setAmount(e.target.value)}
        onDateChange={(e) => setDate(e.target.value)}
        onTypeChange={(e) => setType(e.target.value)}
        onSubmit={handleSubmit}
        onCancel={() => setEditIndex(null)}
      />

      <FinanceSection
        title="Pemasukan"
        data={incomes}
        total={totalIncome}
        onEdit={(item, i) => handleEdit(item, i, "income")}
        onDelete={(i) => setIncomes(incomes.filter((_, idx) => idx !== i))}
      />

      <FinanceSection
        title="Pengeluaran"
        data={expenses}
        total={totalExpense}
        onEdit={(item, i) => handleEdit(item, i, "expense")}
        onDelete={(i) => setExpenses(expenses.filter((_, idx) => idx !== i))}
      />

      <div className="balance">
        Saldo: Rp {(totalIncome - totalExpense).toLocaleString("id-ID")}
      </div>
    </div>
  );
}
