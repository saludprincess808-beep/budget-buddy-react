import { useState } from 'react';

function MealModal({ meal, remainingBudget, onClose, onConfirmOrder }) {
  const [quantity, setQuantity] = useState(1);
  const [portion, setPortion] = useState('Regular');
  const [addOn1, setAddOn1] = useState(false);
  const [addOn2, setAddOn2] = useState(false);
  const [popupType, setPopupType] = useState(null); // 'confirm' or 'overbudget'

  const addOnTotal = (addOn1 ? 45 : 0) + (addOn2 ? 30 : 0);
  const totalPrice = meal.price * quantity + addOnTotal;
  const exceedsBy = totalPrice - remainingBudget;

  const selectedAddOns = [];
  if (addOn1) selectedAddOns.push(meal.addOn1Label);
  if (addOn2) selectedAddOns.push(meal.addOn2Label);

  function handleAddToCartClick() {
    if (exceedsBy > 0) {
      setPopupType('overbudget');
    } else {
      setPopupType('confirm');
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-30 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-lg relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="text-sm font-bold text-gray-600 mb-2 flex items-center gap-1"
        >
          ← Back
        </button>

        <img
          src={meal.image}
          alt={meal.name}
          className="w-full h-40 object-cover rounded-2xl mb-3 bg-stone-100"
        />

        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">{meal.name}</h2>
            <p className="text-xs text-gray-500 mt-0.5">{meal.description}</p>
          </div>
          <span className="text-lg font-extrabold text-amber-600">
            P{meal.price}.00
          </span>
        </div>

        {/* Portion */}
        <div className="mt-4">
          <p className="text-xs font-bold text-gray-700 mb-1.5">Portion</p>
          <div className="flex gap-2">
            {['Regular', 'Large'].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setPortion(size)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                  portion === size
                    ? 'bg-green-600 text-white border-green-600'
                    : 'bg-[#F8F7F2] text-gray-700 border-gray-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="mt-4 space-y-2">
          <p className="text-xs font-bold text-gray-700">Add-ons</p>
          <label className="flex justify-between items-center text-xs bg-[#F8F7F2] p-2.5 rounded-xl cursor-pointer">
            <span>{meal.addOn1Label}</span>
            <span className="font-bold text-amber-600">
              + P45.00{' '}
              <input
                type="checkbox"
                checked={addOn1}
                onChange={(e) => setAddOn1(e.target.checked)}
                className="ml-1"
              />
            </span>
          </label>
          <label className="flex justify-between items-center text-xs bg-[#F8F7F2] p-2.5 rounded-xl cursor-pointer">
            <span>{meal.addOn2Label}</span>
            <span className="font-bold text-amber-600">
              + P30.00{' '}
              <input
                type="checkbox"
                checked={addOn2}
                onChange={(e) => setAddOn2(e.target.checked)}
                className="ml-1"
              />
            </span>
          </label>
        </div>

        {/* Budget Reminder Banner */}
        {exceedsBy > 0 && (
          <div className="mt-4 bg-amber-50 border border-amber-300 rounded-xl p-3 flex items-start gap-2">
            <span className="text-amber-600 font-extrabold text-sm">!</span>
            <div>
              <p className="text-xs font-bold text-amber-800">Budget Reminder</p>
              <p className="text-[11px] text-amber-700">
                This item will exceed your remaining budget by P
                {exceedsBy.toFixed(2)}
              </p>
            </div>
          </div>
        )}

        {/* Quantity (- 1 +) and Add to Cart Button */}
        <div className="mt-5 flex items-center gap-3">
          <div className="flex items-center border border-gray-300 rounded-xl px-2 py-1.5 gap-3">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="font-bold text-base px-1 text-gray-700"
            >
              -
            </button>
            <span className="font-bold text-sm">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="font-bold text-base px-1 text-green-600"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCartClick}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold text-xs py-3 rounded-xl"
          >
            Add to Cart | P{totalPrice}
          </button>
        </div>

        {/* Standard "Add to cart?" Confirmation Popup (PDF p. 17) */}
        {popupType === 'confirm' && (
          <div className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center px-5">
            <div className="bg-white rounded-2xl p-5 max-w-xs w-full text-center shadow-xl space-y-3">
              <h3 className="font-extrabold text-gray-900 text-base">
                Add to cart?
              </h3>
              <p className="text-xs text-gray-600">
                Are you sure about this item?
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPopupType(null)}
                  className="flex-1 border border-gray-300 text-gray-700 font-bold text-xs py-2 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPopupType(null);
                    onConfirmOrder(meal, quantity, totalPrice, selectedAddOns);
                  }}
                  className="flex-1 bg-green-600 text-white font-bold text-xs py-2 rounded-xl"
                >
                  Proceed
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Over-Budget Warning Modal Popup (PDF p. 23) */}
        {popupType === 'overbudget' && (
          <div className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center px-5">
            <div className="bg-white rounded-2xl p-5 max-w-xs w-full text-center shadow-xl space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 font-extrabold text-lg flex items-center justify-center mx-auto">
                !
              </div>
              <h3 className="font-extrabold text-gray-900 text-base">
                Budget limit exceeded
              </h3>
              <p className="text-xs text-gray-600">
                You've reached the maximum amount for your budget. Adding this
                item will exceed your budget.
              </p>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPopupType(null)}
                  className="flex-1 border border-gray-300 text-gray-700 font-bold text-xs py-2 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPopupType(null);
                    onConfirmOrder(meal, quantity, totalPrice, selectedAddOns);
                  }}
                  className="flex-1 bg-amber-600 text-white font-bold text-xs py-2 rounded-xl"
                >
                  Proceed anyway
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MealModal;