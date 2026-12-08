import { useState } from 'react';

function ExpenseSection({ transactions, onAddExpense }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food & Meals');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() === '' || Number(amount) <= 0) {
      setError('Please enter an item name and valid amount.');
      return;
    }

    const newItem = {
      id: Date.now(),
      title: title,
      amount: Number(amount),
      category: category,
      time: 'Just now',
    };

    onAddExpense(newItem);
    setTitle('');
    setAmount('');
    setError('');
  }

  return (
    <div className="space-y-4">
      {/* Add Expense Controlled Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 space-y-3"
      >
        <h3 className="font-bold text-gray-800 text-sm">+ Add Expense</h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            placeholder="Item name (e.g. Tapsilog)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm bg-[#F8F7F2]"
          />
          <input
            type="number"
            placeholder="Amount (P)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm bg-[#F8F7F2]"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-xl px-3 py-2 text-sm bg-[#F8F7F2]"
          >
            <option value="Food & Meals">Food & Meals</option>
            <option value="Drinks">Drinks</option>
            <option value="Snacks">Snacks</option>
            <option value="Transport">Transport</option>
          </select>
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-2 rounded-xl"
        >
          + Add Expense
        </button>
      </form>

      {/* Recent Transactions List */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
        <h3 className="font-bold text-gray-800 text-sm mb-3">
          Recent Transactions
        </h3>
        <div className="divide-y divide-gray-100">
          {transactions.map((item) => (
            <div
              key={item.id}
              className="py-2.5 flex justify-between items-center text-sm"
            >
              <div>
                <p className="font-bold text-gray-800">{item.title}</p>
                <p className="text-xs text-gray-500">
                  {item.time} | {item.category}
                </p>
              </div>
              <span className="font-bold text-amber-600">
                -P{item.amount.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExpenseSection;