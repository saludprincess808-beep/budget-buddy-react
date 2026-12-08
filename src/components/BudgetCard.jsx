import { useState } from 'react';

function BudgetCard({ weeklyBudget, spent, onUpdateBudget }) {
  const [showEdit, setShowEdit] = useState(false);
  const [newBudget, setNewBudget] = useState(weeklyBudget);

  const left = weeklyBudget - spent;
  const percent = Math.min(100, Math.round((spent / weeklyBudget) * 100));

  function handleSave(e) {
    e.preventDefault();
    if (Number(newBudget) > 0) {
      onUpdateBudget(Number(newBudget));
      setShowEdit(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold text-gray-800 text-sm">My Food Budget</h2>
        <button
          onClick={() => {
            setNewBudget(weeklyBudget);
            setShowEdit(!showEdit);
          }}
          className="text-xs font-semibold text-amber-600 hover:underline"
        >
          {showEdit ? 'Cancel' : 'Edit Budget'}
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* Circular Donut Ring from PDF */}
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center shrink-0"
          style={{
            background: `conic-gradient(#d97706 0% ${percent}%, #48a832 ${percent}% 100%)`,
          }}
        >
          <div className="w-18 h-18 bg-white rounded-full flex flex-col items-center justify-center text-center">
            <span className="text-sm font-extrabold text-green-600">
              P{left.toLocaleString()}
            </span>
            <span className="text-[10px] text-gray-500 leading-tight">
              Left
              <br />
              This Week
            </span>
          </div>
        </div>

        {/* Weekly Budget & Spent */}
        <div className="flex-1 space-y-2">
          <div>
            <p className="text-xs text-gray-500">Weekly Budget</p>
            <p className="text-base font-extrabold text-green-600">
              P{weeklyBudget.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Spent</p>
            <p className="text-base font-extrabold text-amber-600">
              P{spent.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Status Message */}
        <div className="text-right max-w-[110px]">
          <p
            className={`text-xs font-bold ${
              left >= 0 ? 'text-green-600' : 'text-red-500'
            }`}
          >
            {left >= 0 ? "You're doing great!" : 'Over budget!'}
          </p>
          <p className="text-[11px] text-gray-500 mt-0.5">
            {left >= 0
              ? "You're within your budget."
              : 'You exceeded your weekly limit.'}
          </p>
        </div>
      </div>

      {/* Edit Budget Section (matches PDF p. 25) */}
      {showEdit && (
        <form onSubmit={handleSave} className="mt-4 pt-3 border-t border-gray-100">
          <p className="text-xs font-semibold text-gray-700 mb-2">
            Set your weekly food budget
          </p>
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              value={newBudget}
              onChange={(e) => setNewBudget(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm"
            />
            <button
              type="submit"
              className="bg-green-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg"
            >
              Save
            </button>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setNewBudget(Number(newBudget) + 500)}
              className="text-xs border border-amber-500 text-amber-600 px-2.5 py-1 rounded-md font-medium"
            >
              + P500
            </button>
            <button
              type="button"
              onClick={() => setNewBudget(Number(newBudget) + 1000)}
              className="text-xs border border-amber-500 text-amber-600 px-2.5 py-1 rounded-md font-medium"
            >
              + P1000
            </button>
            <button
              type="button"
              onClick={() => setNewBudget(Number(newBudget) + 2000)}
              className="text-xs border border-amber-500 text-amber-600 px-2.5 py-1 rounded-md font-medium"
            >
              + P2000
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default BudgetCard;