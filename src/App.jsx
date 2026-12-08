import { useState } from 'react';
import AuthPage from './components/AuthPage';
import BudgetCard from './components/BudgetCard';
import MealCard from './components/MealCard';
import MealModal from './components/MealModal';
import OrderTrackingView from './components/OrderTrackingView';
import ExpenseSection from './components/ExpenseSection';
import ProfileSection from './components/ProfileSection';
import BottomNav from './components/BottomNav';

const MEALS_DATA = [
  {
    id: 1,
    name: 'Jabili',
    price: 65,
    walk: '5 min walk',
    rating: '4.5',
    category: 'Student deals',
    description: 'Crispy chicken with rice & drink',
    addOn1Label: 'Extra Chicken',
    addOn2Label: 'Extra Rice',
    image:
      'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 2,
    name: "Tito's Tapsi",
    price: 50,
    walk: '5 min walk',
    rating: '4.5',
    category: 'Breakfast',
    description: 'Classic tapsilog with sunny-side-up egg and garlic rice',
    addOn1Label: 'Extra Tapa',
    addOn2Label: 'Extra Egg',
    image:
      'https://images.unsplash.com/photo-1582169505937-b9992bd01ed9?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 3,
    name: 'Veggie Stop',
    price: 99,
    walk: '7 min walk',
    rating: '4.5',
    category: 'Healthy',
    description: 'Fresh garden greens with vinaigrette dressing',
    addOn1Label: 'Extra Grilled Tofu',
    addOn2Label: 'Extra Dressing',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 4,
    name: 'Basta Pasta',
    price: 99,
    walk: '6 min walk',
    rating: '4.5',
    category: 'Promos',
    description: 'Creamy Alfredo pasta topped with baked shrimp and parmesan.',
    addOn1Label: 'Extra Shrimp',
    addOn2Label: 'Extra Cheese',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=80',
  },
];

const INITIAL_TRANSACTIONS = [
  {
    id: 1,
    title: "Tito's Tapsi",
    amount: 75,
    category: 'Food & Meals',
    time: '9:30 AM',
  },
  {
    id: 2,
    title: 'Milk T',
    amount: 45,
    category: 'Drinks',
    time: '11:15 AM',
  },
  {
    id: 3,
    title: 'Potato Chips',
    amount: 20,
    category: 'Snacks',
    time: '12:00 PM',
  },
];

const MEAL_PLAN_DAYS = [
  { day: 'MON', date: '19', breakfast: 'Sandwich (P45)', lunch: 'Dumplings (P69)', dinner: 'Rice meal (P89)' },
  { day: 'TUES', date: '20', breakfast: 'Bread (P45)', lunch: 'Togue (P69)', dinner: 'Pansit Bihon (P89)' },
  { day: 'WED', date: '21', breakfast: 'Mixed Veggies/ Salad (P50)', lunch: 'Pasta/ Carbonara (P70)', dinner: 'Bibimbap (P85)' },
  { day: 'THURS', date: '22', breakfast: 'Donuts (P50)', lunch: 'Rice meal (P70)', dinner: 'Steak (P100)' },
  { day: 'FRI', date: '23', breakfast: 'Donuts (P40)', lunch: 'Rice meal (P70)', dinner: 'Steak (P100)' },
  { day: 'SAT', date: '24', breakfast: 'Sushi (P40)', lunch: 'Burrito (P50)', dinner: 'Burger Meal (P100)' },
  { day: 'SUN', date: '25', breakfast: 'Pancakes (P35)', lunch: 'Pasta (P60)', dinner: 'Chicken meal (P99)' },
];

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState('Home');
  const [weeklyBudget, setWeeklyBudget] = useState(1500);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [savedMeals, setSavedMeals] = useState([1, 4]);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDay, setSelectedDay] = useState('MON');
  const [selectedMealModal, setSelectedMealModal] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);

  if (!currentUser) {
    return (
      <AuthPage
        onLogin={(name) => {
          setCurrentUser(name);
          setActivePage('Home');
        }}
      />
    );
  }

  const baseSpent = 710;
  const totalSpent =
    baseSpent + transactions.reduce((total, item) => total + item.amount, 0);
  const remainingBudget = weeklyBudget - totalSpent;

  const firstName = currentUser.split(' ')[0];

  function handleAddExpense(newExpense) {
    setTransactions([newExpense, ...transactions]);
  }

  function handleConfirmOrder(meal, quantity, totalPrice, selectedAddOns = []) {
    const orderExpense = {
      id: Date.now(),
      title: `${meal.name} (${quantity}x)`,
      amount: totalPrice,
      category: 'Food & Meals',
      time: 'Just now',
    };
    setTransactions([orderExpense, ...transactions]);
    setSelectedMealModal(null);

    // Open Order Details -> Location Tracking -> QR Receipt flow
    setActiveOrder({
      mealName: meal.name,
      quantity: quantity,
      total: totalPrice,
      walk: meal.walk,
      addOns: selectedAddOns,
    });
    setActivePage('OrderFlow');
  }

  function handleToggleSave(mealId) {
    if (savedMeals.includes(mealId)) {
      setSavedMeals(savedMeals.filter((id) => id !== mealId));
    } else {
      setSavedMeals([...savedMeals, mealId]);
    }
  }

  const filteredMeals = MEALS_DATA.filter((meal) => {
    const matchName = meal.name.toLowerCase().includes(searchText.toLowerCase());
    const matchCat =
      selectedCategory === 'All' || meal.category === selectedCategory;
    return matchName && matchCat;
  });

  const activeDayPlan = MEAL_PLAN_DAYS.find((d) => d.day === selectedDay);

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-gray-900 pb-24">
      <div className="max-w-md mx-auto px-4 pt-5 space-y-5">
        {/* Top Greeting Header */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold">
              <span className="text-amber-600">Hi, </span>
              <span className="text-green-600">{firstName}!</span>
            </h1>
            <p className="text-xs text-gray-600 font-medium">
              Eat well. Spend smart.
            </p>
          </div>
          <button
            onClick={() => setActivePage('Profile')}
            className="w-9 h-9 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-sm"
            title="Profile"
          >
            {firstName[0]}
          </button>
        </header>

        {/* Budget Summary Card */}
        {activePage !== 'Profile' && (
          <BudgetCard
            weeklyBudget={weeklyBudget}
            spent={totalSpent}
            onUpdateBudget={setWeeklyBudget}
          />
        )}

        {/* ORDER DETAILS -> TRACKING -> QR RECEIPT FLOW */}
        {activePage === 'OrderFlow' && activeOrder && (
          <OrderTrackingView
            order={activeOrder}
            onBackHome={() => setActivePage('Home')}
          />
        )}

        {/* HOME VIEW */}
        {activePage === 'Home' && (
          <>
            <div className="grid grid-cols-4 gap-2 text-center">
              <button
                onClick={() => setActivePage('Search')}
                className="bg-white p-2.5 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-1"
              >
                <span className="text-lg">🍽️</span>
                <span className="text-[10px] font-semibold leading-tight">
                  Find Affordable Meals
                </span>
              </button>
              <button
                onClick={() => {
                  setSelectedCategory('Promos');
                  setActivePage('Search');
                }}
                className="bg-white p-2.5 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-1"
              >
                <span className="text-lg">🏷️</span>
                <span className="text-[10px] font-semibold leading-tight">
                  Food Promos & Discounts
                </span>
              </button>
              <button
                onClick={() => setActivePage('Tracker')}
                className="bg-white p-2.5 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-1"
              >
                <span className="text-lg">📊</span>
                <span className="text-[10px] font-semibold leading-tight">
                  Expense Tracker
                </span>
              </button>
              <button
                onClick={() => setActivePage('MealPlan')}
                className="bg-white p-2.5 rounded-2xl shadow-sm border border-stone-100 flex flex-col items-center gap-1"
              >
                <span className="text-lg">💡</span>
                <span className="text-[10px] font-semibold leading-tight">
                  Meal Plan & Tips
                </span>
              </button>
            </div>

            <section>
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-extrabold text-gray-800 text-base">
                  Affordable Near You
                </h2>
                <button
                  onClick={() => setActivePage('Search')}
                  className="text-xs font-semibold text-amber-600"
                >
                  See all
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {MEALS_DATA.map((meal) => (
                  <MealCard
                    key={meal.id}
                    meal={meal}
                    isSaved={savedMeals.includes(meal.id)}
                    onSave={handleToggleSave}
                    onOrder={(m) => setSelectedMealModal(m)}
                  />
                ))}
              </div>
            </section>

            <section className="bg-amber-600 text-white rounded-2xl p-4 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-base">Student Deals</h3>
                <p className="text-xs text-amber-100">
                  Exclusive discounts just for students!
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory('Student deals');
                  setActivePage('Search');
                }}
                className="bg-white text-amber-700 font-bold text-xs px-3.5 py-2 rounded-xl"
              >
                View Deals
              </button>
            </section>
          </>
        )}

        {/* SEARCH VIEW */}
        {activePage === 'Search' && (
          <section className="space-y-3">
            <h2 className="font-extrabold text-gray-800 text-base">
              Find affordable meals
            </h2>
            <input
              type="text"
              placeholder="Search for meals, restaus, or cuisines..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-full px-4 py-2 text-sm"
            />

            <div className="flex flex-wrap gap-1.5">
              {['All', 'Student deals', 'Promos', 'Healthy', 'Breakfast'].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedCategory === cat
                        ? 'bg-green-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {filteredMeals.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  isSaved={savedMeals.includes(meal.id)}
                  onSave={handleToggleSave}
                  onOrder={(m) => setSelectedMealModal(m)}
                />
              ))}
            </div>
          </section>
        )}

        {/* EXPENSE TRACKER VIEW */}
        {activePage === 'Tracker' && (
          <ExpenseSection
            transactions={transactions}
            onAddExpense={handleAddExpense}
          />
        )}

        {/* SAVED VIEW */}
        {activePage === 'Saved' && (
          <section className="space-y-3">
            <h2 className="font-extrabold text-gray-800 text-base">
              Saved Recipes & Places
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {MEALS_DATA.filter((m) => savedMeals.includes(m.id)).map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  isSaved={true}
                  onSave={handleToggleSave}
                  onOrder={(m) => setSelectedMealModal(m)}
                />
              ))}
            </div>
          </section>
        )}

        {/* WEEKLY MEAL PLAN VIEW */}
        {activePage === 'MealPlan' && (
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-extrabold text-gray-800 text-base">
                  May 19 - 25 Meal Plan
                </h2>
                <p className="text-xs text-gray-500">
                  Select a day to view your budget meals
                </p>
              </div>
              <button
                onClick={() => setActivePage('Home')}
                className="text-xs font-bold text-amber-600"
              >
                Back
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {MEAL_PLAN_DAYS.map((item) => (
                <button
                  key={item.day}
                  onClick={() => setSelectedDay(item.day)}
                  className={`py-2 rounded-xl text-[10px] font-bold ${
                    selectedDay === item.day
                      ? 'bg-green-600 text-white'
                      : 'bg-[#F8F7F2] text-gray-700'
                  }`}
                >
                  <div>{item.day}</div>
                  <div className="text-xs mt-0.5">{item.date}</div>
                </button>
              ))}
            </div>

            {activeDayPlan && (
              <div className="space-y-2 pt-2">
                <div className="bg-[#F8F7F2] p-3 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-[11px] text-gray-500 font-semibold">
                      Breakfast
                    </p>
                    <p className="text-sm font-bold">{activeDayPlan.breakfast}</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">
                    Healthy
                  </span>
                </div>
                <div className="bg-[#F8F7F2] p-3 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-[11px] text-gray-500 font-semibold">
                      Lunch
                    </p>
                    <p className="text-sm font-bold">{activeDayPlan.lunch}</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">
                    Healthy
                  </span>
                </div>
                <div className="bg-[#F8F7F2] p-3 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-[11px] text-gray-500 font-semibold">
                      Dinner
                    </p>
                    <p className="text-sm font-bold">{activeDayPlan.dinner}</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">
                    Healthy
                  </span>
                </div>
              </div>
            )}
          </section>
        )}

        {/* PROFILE & LOG OUT VIEW */}
        {activePage === 'Profile' && (
          <ProfileSection
            userName={currentUser}
            weeklyBudget={weeklyBudget}
            spent={totalSpent}
            onViewTransactions={() => setActivePage('Tracker')}
            onLogout={() => setCurrentUser(null)}
          />
        )}
      </div>

      {/* Meal Quantity, Add-ons & Over-Budget Popup Modal */}
      {selectedMealModal && (
        <MealModal
          meal={selectedMealModal}
          remainingBudget={remainingBudget}
          onClose={() => setSelectedMealModal(null)}
          onConfirmOrder={handleConfirmOrder}
        />
      )}

      {/* Bottom Navigation Bar */}
      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}

export default App;