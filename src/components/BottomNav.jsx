function BottomNav({ activePage, setActivePage }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 z-20">
      <div className="max-w-md mx-auto flex justify-between items-center text-xs">
        <button
          onClick={() => setActivePage('Home')}
          className={`flex flex-col items-center ${
            activePage === 'Home' ? 'text-amber-600 font-bold' : 'text-gray-500'
          }`}
        >
          <span className="text-lg">🏠</span>
          <span>Home</span>
        </button>

        <button
          onClick={() => setActivePage('Search')}
          className={`flex flex-col items-center ${
            activePage === 'Search' ? 'text-amber-600 font-bold' : 'text-gray-500'
          }`}
        >
          <span className="text-lg">🔍</span>
          <span>Search</span>
        </button>

        <button
          onClick={() => setActivePage('Tracker')}
          className="bg-green-600 text-white w-11 h-11 rounded-full flex items-center justify-center text-xl font-bold shadow-md -mt-4"
          title="Expense Tracker"
        >
          +
        </button>

        <button
          onClick={() => setActivePage('Saved')}
          className={`flex flex-col items-center ${
            activePage === 'Saved' ? 'text-amber-600 font-bold' : 'text-gray-500'
          }`}
        >
          <span className="text-lg">♥</span>
          <span>Saved</span>
        </button>

        <button
          onClick={() => setActivePage('Profile')}
          className={`flex flex-col items-center ${
            activePage === 'Profile'
              ? 'text-amber-600 font-bold'
              : 'text-gray-500'
          }`}
        >
          <span className="text-lg">👤</span>
          <span>Profile</span>
        </button>
      </div>
    </nav>
  );
}

export default BottomNav;