import { useState } from 'react';

function OrderTrackingView({ order, onBackHome }) {
  // 'details' -> 'tracking' -> 'receipt'
  const [step, setStep] = useState('details');

  return (
    <div className="space-y-4">
      {/* STEP 1: Your Order Details (PDF p. 16) */}
      {step === 'details' && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-extrabold text-gray-900 text-base">
              Your Order Details
            </h2>
            <button
              onClick={onBackHome}
              className="text-xs font-bold text-gray-500"
            >
              Cancel
            </button>
          </div>

          <div className="bg-[#F8F7F2] rounded-xl p-3.5 space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  {order.mealName} - {order.quantity} serving
                  {order.quantity > 1 ? 's' : ''}
                </p>
                {order.addOns.length > 0 && (
                  <p className="text-xs text-gray-500">
                    Add-ons: {order.addOns.join(', ')}
                  </p>
                )}
              </div>
              <span className="font-extrabold text-amber-600 text-sm">
                P{order.total.toFixed(2)}
              </span>
            </div>

            <div className="border-t border-gray-200 pt-2 text-xs space-y-1">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span>P{order.total}</span>
              </div>
              <div className="flex justify-between font-extrabold text-gray-900 text-sm">
                <span>Total:</span>
                <span className="text-green-600">P{order.total}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setStep('tracking')}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-3 rounded-xl"
          >
            Confirm Order & Track
          </button>
        </div>
      )}

      {/* STEP 2: Location & Live Order Status (PDF p. 18) */}
      {step === 'tracking' && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 space-y-4">
          <h2 className="font-extrabold text-gray-900 text-base">Location</h2>

          {/* Map Route Box matching PDF p. 18 */}
          <div className="relative bg-stone-100 rounded-2xl h-44 border border-stone-200 overflow-hidden p-4 flex flex-col justify-between">
            {/* Simple street grid lines */}
            <div className="absolute inset-0 opacity-30 pointer-events-none bg-[radial-gradient(#9ca3af_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="relative z-10 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center text-sm shadow">
                🍗
              </span>
              <span className="bg-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-xs">
                Restaurant ({order.mealName})
              </span>
            </div>

            <div className="relative z-10 self-center bg-white border border-blue-200 px-3 py-1 rounded-full text-xs font-bold text-blue-700 shadow-xs">
              🚶 Walk: {order.walk}
            </div>

            <div className="relative z-10 self-end flex items-center gap-2">
              <span className="bg-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-xs">
                Your Location
              </span>
              <span className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm shadow">
                🏠
              </span>
            </div>
          </div>

          {/* Order Placed / Restaurant Preparing Status */}
          <div className="space-y-2 pl-1">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-green-600" />
              <span className="text-xs font-bold text-gray-900">
                Order Placed
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-600">
                Restaurant Preparing
              </span>
            </div>
          </div>

          <div className="bg-[#F8F7F2] p-3 rounded-xl flex justify-between items-center text-xs">
            <span className="font-bold">
              {order.mealName} - {order.quantity} serving
            </span>
            <span className="font-extrabold text-green-600">
              P{order.total.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => setStep('receipt')}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm py-3 rounded-xl"
          >
            Order Receipt
          </button>
        </div>
      )}

      {/* STEP 3: Order Receipt & QR Code (PDF p. 19) */}
      {step === 'receipt' && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-100 space-y-4">
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <div>
              <h2 className="font-extrabold text-gray-900 text-base">
                Order Receipt
              </h2>
              <p className="text-xs text-gray-500">Order#9482</p>
            </div>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full">
              Confirmed
            </span>
          </div>

          <div className="text-xs space-y-1.5 text-gray-700">
            <p className="font-bold text-gray-900">Restaurant Information</p>
            <p>Restaurant: {order.mealName}</p>
            <p className="font-bold text-gray-900 pt-2">Order Details:</p>
            <p>
              {order.quantity}x {order.mealName}
            </p>
            {order.addOns.map((addon) => (
              <p key={addon}>1x {addon}</p>
            ))}
            <p>1x Rice & Drinks</p>
          </div>

          <div className="border-t border-b border-gray-100 py-2.5 text-xs space-y-1">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>P{order.total}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm text-green-600">
              <span>Total Amount:</span>
              <span>P{order.total}</span>
            </div>
            <p className="text-gray-500 pt-1">Payment Method: Cash</p>
          </div>

          {/* QR Code Box matching PDF p. 19 */}
          <div className="text-center space-y-2 pt-1">
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BudgetBuddy-Order9482-${encodeURIComponent(
                order.mealName
              )}`}
              alt="Order QR Code"
              className="w-36 h-36 mx-auto border border-gray-200 rounded-xl p-2 bg-white"
            />
            <p className="text-xs font-bold text-gray-800">
              Show QR Code at the Restaurant
            </p>
          </div>

          <button
            onClick={onBackHome}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-2.5 rounded-xl"
          >
            Back to Home
          </button>
        </div>
      )}
    </div>
  );
}

export default OrderTrackingView;