const { useState, useRef, useEffect, useCallback, useMemo } = React;

function App() {
  const [expenses, setExpenses] = useState([]);
  const inputRef = useRef();

  useEffect(() => {
    // Mock API data
    setTimeout(() => {
      setExpenses([
        { id: 1, title: "Groceries", amount: 50 },
        { id: 2, title: "Fuel", amount: 30 }
      ]);
    }, 500);
  }, []);

  // Add new expense
  const addExpense = useCallback((expense) => {
    setExpenses(prev => [...prev, { id: prev.length + 1, ...expense }]);
  }, []);

  // Delete expense
  const deleteExpense = useCallback((id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  }, []);

  // Calculate total
  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  return (
    <div>
      <h1>Expense Tracker</h1>
      <ExpenseForm addExpense={addExpense} inputRef={inputRef} />
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
      <h3>Total: ${totalAmount}</h3>
    </div>
  );
}

function ExpenseForm({ addExpense, inputRef }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    addExpense({ title, amount: parseFloat(amount) });
    setTitle(""); setAmount("");
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}

function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      {expenses.map(e => (
        <div key={e.id} className="expense-item">
          <span>{e.title}</span>
          <span>${e.amount}</span>
          <button onClick={() => deleteExpense(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
