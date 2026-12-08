
import React from "react";

const meals = [
  {
    id: 1,
    name: "Stir fry Pasta",
    description: "Stir fry pasta yada yada yada because of Sesan",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
  },
  {
    id: 2,
    name: "Meat Balls",
    description: "Stir fry pasta yada yada yada because of Sesan",
    image:
      "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=600",
  },
  {
    id: 3,
    name: "Burger Meal",
    description: "Stir fry pasta yada yada yada because of Sesan",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
];

const SpecialMeals = () => {
  return (
    <section className="w-full bg-[#003B36] px-6 md:px-16 py-16 md:py-20">

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Special Meals of the day!
          </h2>

          <p className="text-gray-300 text-sm leading-6 mt-4 max-w-lg mx-auto">
            Check our specials of the day and get discounts on all
            our meals and swift delivery to whatever location
            within Ilorin.
          </p>

        </div>

        {/* Meals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">

          {meals.map((meal) => (
            <div
              key={meal.id}
              className="flex flex-col items-center text-center"
            >

              {/* Food Image */}
              <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-6">

                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />

              </div>

              {/* Meal Name */}
              <h3 className="text-lg md:text-xl font-semibold text-[#E9C28E]">
                {meal.name}
              </h3>

              {/* Meal Description */}
              <p className="text-gray-300 text-sm leading-6 mt-2 max-w-xs">
                {meal.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default SpecialMeals;
