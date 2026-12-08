import { useState } from 'react';

function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showRecent, setShowRecent] = useState(false);
  const [error, setError] = useState('');

  const recentUsers = ['Cooper Duper', 'Jonas', 'Danielle'];

  function handleSelectRecent(user) {
    setUsername(user);
    setPassword('********');
    setShowRecent(false);
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (username.trim() === '') {
      setError('Please enter or select a username.');
      return;
    }
    onLogin(username.trim());
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2] flex flex-col items-center justify-center px-5">
      <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
        {/* Budget Buddy Logo */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-extrabold italic tracking-tight leading-none">
            <span className="text-amber-600 block">Budget</span>
            <span className="text-green-600 block">Buddy</span>
          </h1>
        </div>

        {/* Log in / Sign up Tabs */}
        <div className="grid grid-cols-2 border-b border-gray-200 mb-5 text-sm font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`pb-2.5 ${
              mode === 'login'
                ? 'border-b-2 border-green-600 text-green-600'
                : 'text-gray-400'
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setShowRecent(false);
              setError('');
            }}
            className={`pb-2.5 ${
              mode === 'signup'
                ? 'border-b-2 border-green-600 text-green-600'
                : 'text-gray-400'
            }`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative">
          {/* Username Input */}
          <div>
            <input
              type="text"
              placeholder="Username or Email"
              value={username}
              onFocus={() => mode === 'login' && setShowRecent(true)}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-[#F8F7F2]"
            />

            {/* Recent Accounts Dropdown from PDF */}
            {mode === 'login' && showRecent && (
              <div className="mt-1.5 bg-white border border-gray-200 rounded-xl shadow-md p-2.5">
                <div className="flex justify-between items-center mb-1.5 px-1">
                  <span className="text-[10px] font-bold text-gray-400 tracking-wider">
                    RECENT ACCOUNTS
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowRecent(false)}
                    className="text-xs text-gray-400 font-bold"
                  >
                    ✕
                  </button>
                </div>
                <div className="space-y-1">
                  {recentUsers.map((user) => (
                    <button
                      key={user}
                      type="button"
                      onClick={() => handleSelectRecent(user)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-amber-50 text-sm font-semibold text-gray-800 flex items-center gap-2"
                    >
                      <span className="w-6 h-6 rounded-full bg-amber-600 text-white text-xs flex items-center justify-center font-bold">
                        {user[0]}
                      </span>
                      <span>{user}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Password Input */}
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm bg-[#F8F7F2]"
            />
            <div className="text-right mt-1">
              <span className="text-xs text-amber-600 font-medium cursor-pointer">
                Forgot Password?
              </span>
            </div>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 rounded-xl text-sm"
          >
            {mode === 'login' ? 'Log in' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-xs text-gray-500 mt-5">
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="text-amber-600 font-bold"
              >
                Sign up.
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-amber-600 font-bold"
              >
                Log in.
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default AuthPage;