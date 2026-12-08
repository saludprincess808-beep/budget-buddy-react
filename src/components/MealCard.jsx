function MealCard({ meal, isSaved, onSave, onOrder }) {
  const { name, price, walk, rating, image } = meal;

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-stone-100 flex flex-col justify-between">
      <div>
        <div className="relative mb-2">
          <img
            src={image}
            alt={name}
            className="w-full h-24 object-cover rounded-xl bg-stone-100"
          />
          <span className="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
            P{price}
          </span>
        </div>

        <h3 className="font-bold text-gray-900 text-sm">{name}</h3>

        <div className="flex items-center justify-between mt-1 text-xs">
          <span className="text-gray-500">🚶 {walk}</span>
          <span className="text-green-600 font-bold">★ {rating}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mt-3">
        <button
          onClick={() => onOrder(meal)}
          className="flex-1 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold py-1.5 rounded-lg"
        >
          Order
        </button>
        <button
          onClick={() => onSave(meal.id)}
          className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
            isSaved
              ? 'border-amber-600 text-amber-600 bg-amber-50'
              : 'border-gray-200 text-gray-500'
          }`}
        >
          {isSaved ? '♥' : '♡'}
        </button>
      </div>
    </div>
  );
}

export default MealCard;