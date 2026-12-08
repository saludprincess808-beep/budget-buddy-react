import { useState } from 'react';

function ProfileSection({
  userName,
  weeklyBudget,
  spent,
  onViewTransactions,
  onLogout,
}) {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const left = weeklyBudget - spent;

  return (
    <div className="space-y-4">
      {/* User Profile Card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-amber-600 text-white font-extrabold text-lg flex items-center justify-center">
          {userName[0]}
        </div>
        <div>
          <p className="text-xs text-gray-500">My Profile</p>
          <h2 className="font-extrabold text-gray-900 text-base">{userName}</h2>
        </div>
      </div>

      {/* Overview Box from PDF p. 10 */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100">
        <h3 className="font-bold text-gray-800 text-sm mb-3">Overview</h3>
        <div className="grid grid-cols-3 text-center gap-2">
          <div className="bg-[#F8F7F2] p-2.5 rounded-xl">
            <p className="text-[11px] text-gray-500">Weekly Budget</p>
            <p className="text-sm font-extrabold text-green-600">
              P{weeklyBudget.toLocaleString()}
            </p>
          </div>
          <div className="bg-[#F8F7F2] p-2.5 rounded-xl">
            <p className="text-[11px] text-gray-500">Spent</p>
            <p className="text-sm font-extrabold text-amber-600">
              P{spent.toLocaleString()}
            </p>
          </div>
          <div className="bg-[#F8F7F2] p-2.5 rounded-xl">
            <p className="text-[11px] text-gray-500">Left This Week</p>
            <p className="text-sm font-extrabold text-green-600">
              P{left.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Transactions Banner from PDF p. 10 */}
      <div className="bg-amber-50 border-2 border-amber-600 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-amber-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
          ☰
        </div>
        <div>
          <h3 className="font-extrabold text-gray-900 text-sm">
            RECENT TRANSACTIONS
          </h3>
          <p className="text-xs text-gray-700">
            P{spent.toLocaleString()} spent this week.
          </p>
          <button
            type="button"
            onClick={onViewTransactions}
            className="text-xs font-bold underline text-amber-700 mt-0.5"
          >
            View all transaction details.
          </button>
        </div>
      </div>

      {/* Log Out Card from PDF p. 10-11 */}
      <button
        type="button"
        onClick={() => setShowLogoutConfirm(true)}
        className="w-full bg-white rounded-2xl p-4 shadow-sm border border-red-200 text-left hover:bg-red-50 transition"
      >
        <p className="font-extrabold text-red-600 text-sm">LOG OUT</p>
        <p className="text-xs text-gray-500">Log out of your account</p>
      </button>

      {/* Log Out Confirmation Modal (matches PDF p. 11) */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center px-5">
          <div className="bg-white rounded-2xl p-5 max-w-xs w-full text-center shadow-xl space-y-3">
            <h3 className="font-extrabold text-gray-900 text-base">LOG OUT?</h3>
            <p className="text-xs text-gray-600">
              Are you sure you want to log out of your account?
            </p>
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 border border-gray-300 text-gray-700 font-bold text-xs py-2 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="flex-1 bg-red-600 text-white font-bold text-xs py-2 rounded-xl"
              >
                Yes, Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfileSection;