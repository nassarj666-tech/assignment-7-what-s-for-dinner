var recipes = [
    // Recipe 1
    {
        name: "Classic Beef Burger",
        desc: "Juicy homemade burger with all the fixings",
        img: "./Assets/Images/Recipe-1.jpg",
        difficulty: "easy",
        cuisine: "american",
        rating: 4.6,
        reviews: 421,
        prep: "15 min",
        cook: "20 min",
        servings: "4 people",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        instructions: [
            "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
            "Add cheese slices in the last minute of cooking and cover to melt.",
            "Toast burger buns lightly on the grill or in a pan.",
            "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
        ],
        nutrition: {
            calories: "650 kcal",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        tips: [
            "Don't press down on burgers while cooking - keeps them juicy",
            "Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor"
        ]
    },
    // Recipe 2
    {
        name: "Spaghetti Carbonara",
        desc: "Creamy Italian pasta with crispy bacon and parmesan",
        img: "./Assets/Images/Recipe-2.jpg",
        difficulty: "medium",
        cuisine: "italian",
        rating: 4.8,
        reviews: 538,
        prep: "10 min",
        cook: "20 min",
        servings: "4 people",
        ingredients: [
            "400g spaghetti",
            "200g bacon or pancetta, diced",
            "4 egg yolks",
            "1 whole egg",
            "100g grated parmesan cheese",
            "2 garlic cloves",
            "Black pepper, freshly ground",
            "Salt for the pasta water"
        ],
        instructions: [
            "Boil spaghetti in well-salted water until al dente, then save 1 cup of the pasta water.",
            "Fry the bacon in a pan over medium heat until golden and crispy.",
            "Whisk egg yolks, the whole egg, parmesan, and plenty of black pepper in a bowl.",
            "Drain the pasta and add it to the pan with the bacon, off the heat.",
            "Pour in the egg mixture and toss quickly, adding pasta water to make a silky sauce.",
            "Serve immediately with extra parmesan and black pepper."
        ],
        nutrition: {
            calories: "720 kcal",
            protein: "32g",
            carbs: "78g",
            fat: "28g",
            fiber: "4g",
            sodium: "850mg"
        },
        tips: [
            "Take the pan off the heat before adding eggs so they don't scramble",
            "Use pasta water to make the sauce creamy instead of adding cream",
            "Freshly grated parmesan melts better than pre-grated",
            "Serve right away, carbonara doesn't wait"
        ]
    },
    // Recipe 3
    {
        name: "Chicken Tacos",
        desc: "Spicy grilled chicken tacos with fresh salsa and lime",
        img: "./Assets/Images/Recipe-3.jpg",
        difficulty: "easy",
        cuisine: "mexican",
        rating: 4.5,
        reviews: 312,
        prep: "20 min",
        cook: "15 min",
        servings: "4 people",
        ingredients: [
            "500g chicken breast, sliced",
            "8 small corn tortillas",
            "2 tsp taco seasoning",
            "1 tbsp olive oil",
            "2 tomatoes, diced",
            "1 red onion, finely chopped",
            "Fresh coriander leaves",
            "2 limes",
            "Sour cream"
        ],
        instructions: [
            "Mix the chicken with taco seasoning, olive oil, and the juice of one lime.",
            "Let the chicken marinate for at least 15 minutes.",
            "Cook the chicken in a hot skillet for 6-7 minutes until golden and cooked through.",
            "Mix tomatoes, onion, coriander, and lime juice to make a quick salsa.",
            "Warm the tortillas for 30 seconds on each side in a dry pan.",
            "Fill tortillas with chicken, top with salsa and sour cream, and serve."
        ],
        nutrition: {
            calories: "480 kcal",
            protein: "36g",
            carbs: "44g",
            fat: "16g",
            fiber: "6g",
            sodium: "640mg"
        },
        tips: [
            "Slice the chicken thin so it cooks fast and stays juicy",
            "Warm tortillas right before serving so they don't crack",
            "Add a pinch of salt to the salsa and let it sit for 5 minutes",
            "Squeeze fresh lime over the tacos just before eating"
        ]
    },
    // Recipe 4
    {
        name: "Chicken Stir Fry",
        desc: "Quick Asian-style chicken with crunchy vegetables and soy sauce",
        img: "./Assets/Images/Recipe-4.jpg",
        difficulty: "easy",
        cuisine: "asian",
        rating: 4.4,
        reviews: 267,
        prep: "15 min",
        cook: "10 min",
        servings: "3 people",
        ingredients: [
            "400g chicken breast, thinly sliced",
            "1 red bell pepper, sliced",
            "1 carrot, cut into thin strips",
            "1 cup broccoli florets",
            "3 tbsp soy sauce",
            "1 tbsp honey",
            "2 garlic cloves, minced",
            "1 tsp fresh ginger, grated",
            "2 tbsp vegetable oil",
            "Cooked rice for serving"
        ],
        instructions: [
            "Mix soy sauce, honey, garlic, and ginger in a small bowl to make the sauce.",
            "Heat the oil in a wok or large pan over very high heat.",
            "Cook the chicken for 4-5 minutes until golden, then remove it from the pan.",
            "Stir fry the carrot and broccoli for 3 minutes, then add the bell pepper.",
            "Return the chicken to the pan and pour in the sauce.",
            "Toss for 1-2 minutes until everything is coated and serve over rice."
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "34g",
            carbs: "46g",
            fat: "12g",
            fiber: "5g",
            sodium: "980mg"
        },
        tips: [
            "Keep the heat high so the vegetables stay crunchy",
            "Cut everything before you start, stir fry cooks very fast",
            "Don't overcrowd the pan, cook in batches if needed",
            "Add the sauce at the end so it doesn't burn"
        ]
    },
    // Recipe 5
    {
        name: "Margherita Pizza",
        desc: "Classic Italian pizza with fresh mozzarella and basil",
        img: "./Assets/Images/Recipe-5.jpg",
        difficulty: "medium",
        cuisine: "italian",
        rating: 4.7,
        reviews: 485,
        prep: "30 min",
        cook: "15 min",
        servings: "4 people",
        ingredients: [
            "500g pizza dough",
            "200g tomato passata",
            "250g fresh mozzarella, sliced",
            "Fresh basil leaves",
            "2 tbsp olive oil",
            "1 garlic clove, minced",
            "Pinch of salt",
            "Semolina or flour for dusting"
        ],
        instructions: [
            "Preheat the oven to its highest temperature with a baking tray inside.",
            "Mix the passata with garlic, a pinch of salt, and a little olive oil.",
            "Stretch the dough into a thin round on a floured surface.",
            "Spread the sauce over the dough, leaving a border for the crust.",
            "Top with mozzarella slices and bake for 10-12 minutes until the crust is golden.",
            "Add fresh basil and a drizzle of olive oil, then slice and serve."
        ],
        nutrition: {
            calories: "580 kcal",
            protein: "24g",
            carbs: "72g",
            fat: "20g",
            fiber: "4g",
            sodium: "860mg"
        },
        tips: [
            "Preheat the tray so the base cooks crisp from the start",
            "Don't overload the pizza, less topping means a better crust",
            "Add the basil after baking so it stays fresh and green",
            "Pat the mozzarella dry to avoid a soggy center"
        ]
    },
    // Recipe 6
    {
        name: "Grilled Salmon",
        desc: "Flaky salmon fillets with lemon, garlic and fresh herbs",
        img: "./Assets/Images/Recipe-6.jpg",
        difficulty: "easy",
        cuisine: "mediterranean",
        rating: 4.6,
        reviews: 354,
        prep: "10 min",
        cook: "12 min",
        servings: "2 people",
        ingredients: [
            "2 salmon fillets",
            "2 tbsp olive oil",
            "2 garlic cloves, minced",
            "1 lemon",
            "1 tsp dried oregano",
            "Fresh parsley, chopped",
            "Salt and black pepper",
            "Steamed vegetables for serving"
        ],
        instructions: [
            "Mix olive oil, garlic, oregano, lemon juice, salt, and pepper in a small bowl.",
            "Brush the mixture over the salmon fillets and let them sit for 10 minutes.",
            "Heat a grill or pan over medium-high heat and lightly oil it.",
            "Cook the salmon skin-side down for 5-6 minutes, then flip once.",
            "Cook for another 3-4 minutes until the fish flakes easily with a fork.",
            "Top with parsley and lemon slices and serve with steamed vegetables."
        ],
        nutrition: {
            calories: "410 kcal",
            protein: "40g",
            carbs: "4g",
            fat: "26g",
            fiber: "1g",
            sodium: "380mg"
        },
        tips: [
            "Pat the salmon dry so it gets a nice golden sear",
            "Flip only once to keep the fillet from breaking",
            "Don't overcook, salmon is best when just flaky",
            "Let it rest for 2 minutes before serving"
        ]
    },
    // Recipe 7
    {
        name: "Chicken Shawarma",
        desc: "Marinated spiced chicken wrapped in warm bread with garlic sauce",
        img: "./Assets/Images/Recipe-7.jpg",
        difficulty: "medium",
        cuisine: "middle eastern",
        rating: 4.8,
        reviews: 603,
        prep: "20 min",
        cook: "20 min",
        servings: "4 people",
        ingredients: [
            "600g chicken thighs, sliced",
            "4 pita or shawarma breads",
            "3 tbsp plain yogurt",
            "2 tsp shawarma spice mix",
            "3 garlic cloves, minced",
            "1 tbsp lemon juice",
            "Pickled cucumbers",
            "Tomato slices",
            "Garlic sauce (toum)"
        ],
        instructions: [
            "Mix chicken with yogurt, spices, garlic, lemon juice, and a little oil.",
            "Marinate for at least 30 minutes, or overnight for best flavor.",
            "Cook the chicken in a hot skillet for 8-10 minutes until browned and cooked through.",
            "Warm the bread on a dry pan for 20 seconds on each side.",
            "Spread garlic sauce over the bread and add the chicken.",
            "Top with pickles and tomato, then roll tightly and serve."
        ],
        nutrition: {
            calories: "540 kcal",
            protein: "42g",
            carbs: "46g",
            fat: "20g",
            fiber: "3g",
            sodium: "890mg"
        },
        tips: [
            "Chicken thighs stay juicier than breast in this recipe",
            "Cook the chicken in batches to get a good char",
            "Marinate longer for deeper flavor",
            "Wrap the sandwich in paper to keep it neat while eating"
        ]
    },
    // Recipe 8
    {
        name: "Vegetable Curry",
        desc: "Creamy coconut curry with tender vegetables and warm spices",
        img: "./Assets/Images/Recipe-8.jpg",
        difficulty: "easy",
        cuisine: "indian",
        rating: 4.5,
        reviews: 298,
        prep: "15 min",
        cook: "25 min",
        servings: "4 people",
        ingredients: [
            "2 potatoes, cubed",
            "1 cup cauliflower florets",
            "1 cup green peas",
            "1 onion, chopped",
            "2 tbsp curry powder",
            "400ml coconut milk",
            "2 garlic cloves, minced",
            "1 tsp fresh ginger, grated",
            "2 tbsp vegetable oil",
            "Cooked rice for serving"
        ],
        instructions: [
            "Heat the oil in a large pot and cook the onion until soft and golden.",
            "Add the garlic, ginger, and curry powder and stir for 1 minute.",
            "Add the potatoes and cauliflower and coat them in the spices.",
            "Pour in the coconut milk and add a little water, then bring to a simmer.",
            "Cook for 15-20 minutes until the vegetables are tender, adding the peas at the end.",
            "Season with salt and serve hot over rice."
        ],
        nutrition: {
            calories: "430 kcal",
            protein: "9g",
            carbs: "58g",
            fat: "19g",
            fiber: "8g",
            sodium: "520mg"
        },
        tips: [
            "Toast the curry powder in oil for a deeper flavor",
            "Cut the vegetables the same size so they cook evenly",
            "A squeeze of lime at the end brightens the sauce",
            "It tastes even better the next day"
        ]
    },
    // Recipe 9
    {
        name: "Chicken Caesar Salad",
        desc: "Crisp romaine with grilled chicken, parmesan and crunchy croutons",
        img: "./Assets/Images/Recipe-9.jpg",
        difficulty: "easy",
        cuisine: "american",
        rating: 4.3,
        reviews: 241,
        prep: "15 min",
        cook: "10 min",
        servings: "2 people",
        ingredients: [
            "2 chicken breasts",
            "1 large romaine lettuce",
            "50g parmesan, shaved",
            "1 cup croutons",
            "3 tbsp Caesar dressing",
            "1 tbsp olive oil",
            "Salt and black pepper",
            "Lemon wedges"
        ],
        instructions: [
            "Season the chicken with salt, pepper, and a little olive oil.",
            "Grill or pan-fry the chicken for 5-6 minutes per side until cooked through.",
            "Let the chicken rest for 5 minutes, then slice it.",
            "Tear the romaine into bite-size pieces and place in a large bowl.",
            "Toss the lettuce with the Caesar dressing until lightly coated.",
            "Top with chicken, parmesan, and croutons and serve with lemon wedges."
        ],
        nutrition: {
            calories: "460 kcal",
            protein: "44g",
            carbs: "18g",
            fat: "24g",
            fiber: "3g",
            sodium: "820mg"
        },
        tips: [
            "Dry the lettuce well so the dressing sticks",
            "Add the croutons last so they stay crunchy",
            "Let the chicken rest before slicing to keep it juicy",
            "Use a light hand with the dressing, you can always add more"
        ]
    },
    // Recipe 10
    {
        name: "Pancakes",
        desc: "Fluffy golden pancakes with maple syrup and fresh berries",
        img: "./Assets/Images/Recipe-10.jpg",
        difficulty: "easy",
        cuisine: "american",
        rating: 4.9,
        reviews: 770,
        prep: "10 min",
        cook: "15 min",
        servings: "4 people",
        ingredients: [
            "1 1/2 cups all-purpose flour",
            "2 tbsp sugar",
            "2 tsp baking powder",
            "1/2 tsp salt",
            "1 1/4 cups milk",
            "1 large egg",
            "3 tbsp melted butter",
            "Maple syrup",
            "Fresh berries"
        ],
        instructions: [
            "Mix the flour, sugar, baking powder, and salt in a large bowl.",
            "Whisk the milk, egg, and melted butter in a separate bowl.",
            "Pour the wet mixture into the dry ingredients and stir until just combined.",
            "Heat a lightly greased pan over medium heat.",
            "Pour 1/4 cup of batter per pancake and cook until bubbles form, then flip.",
            "Cook for another minute until golden and serve with syrup and berries."
        ],
        nutrition: {
            calories: "380 kcal",
            protein: "9g",
            carbs: "58g",
            fat: "12g",
            fiber: "2g",
            sodium: "560mg"
        },
        tips: [
            "Don't overmix the batter, a few lumps keep pancakes fluffy",
            "Let the batter rest for 5 minutes before cooking",
            "Wait for bubbles on the surface before flipping",
            "Keep finished pancakes warm in a low oven while you cook the rest"
        ]
    },
    // Recipe 11
    {
        name: "Beef Lasagna",
        desc: "Layers of pasta, rich meat sauce and creamy béchamel baked to perfection",
        img: "./Assets/Images/Recipe-11.jpg",
        difficulty: "hard",
        cuisine: "italian",
        rating: 4.8,
        reviews: 524,
        prep: "40 min",
        cook: "50 min",
        servings: "6 people",
        ingredients: [
            "12 lasagna sheets",
            "500g ground beef",
            "1 onion, finely chopped",
            "2 garlic cloves, minced",
            "400g crushed tomatoes",
            "500ml béchamel sauce",
            "200g grated mozzarella",
            "50g grated parmesan"
        ],
        instructions: [
            "Cook the onion and garlic in a pan until soft, then add the beef and brown it.",
            "Add the crushed tomatoes, salt, and pepper, then simmer for 20 minutes.",
            "Preheat the oven to 180°C and lightly grease a baking dish.",
            "Spread a layer of meat sauce, then lasagna sheets, then béchamel.",
            "Repeat the layers and finish with béchamel, mozzarella, and parmesan.",
            "Bake for 40-45 minutes until golden, then rest for 10 minutes before slicing."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "38g",
            carbs: "56g",
            fat: "34g",
            fiber: "4g",
            sodium: "910mg"
        },
        tips: [
            "Let the lasagna rest before cutting so the layers hold together",
            "Simmer the meat sauce longer for a deeper flavor",
            "Cover with foil for the first 25 minutes to avoid burning the top",
            "It tastes even better the next day"
        ]
    },
    // Recipe 12
    {
        name: "Chicken Fajitas",
        desc: "Sizzling chicken strips with peppers and onions in warm tortillas",
        img: "./Assets/Images/Recipe-12.jpg",
        difficulty: "easy",
        cuisine: "mexican",
        rating: 4.5,
        reviews: 330,
        prep: "15 min",
        cook: "15 min",
        servings: "4 people",
        ingredients: [
            "500g chicken breast, sliced into strips",
            "1 red bell pepper, sliced",
            "1 green bell pepper, sliced",
            "1 onion, sliced",
            "2 tbsp fajita seasoning",
            "2 tbsp olive oil",
            "8 flour tortillas",
            "Lime wedges"
        ],
        instructions: [
            "Toss the chicken with half the fajita seasoning and a little oil.",
            "Cook the chicken in a hot skillet for 6-7 minutes until golden, then set aside.",
            "In the same pan, cook the peppers and onion for 5 minutes until slightly charred.",
            "Return the chicken to the pan and add the remaining seasoning.",
            "Warm the tortillas in a dry pan or the microwave.",
            "Serve the chicken and vegetables in tortillas with a squeeze of lime."
        ],
        nutrition: {
            calories: "470 kcal",
            protein: "35g",
            carbs: "46g",
            fat: "17g",
            fiber: "5g",
            sodium: "720mg"
        },
        tips: [
            "Use a very hot pan to get that smoky, charred flavor",
            "Cut the chicken and vegetables into similar-sized strips",
            "Don't overcrowd the pan, cook in two batches if needed",
            "Wrap the tortillas in foil to keep them warm"
        ]
    },
    // Recipe 13
    {
        name: "Tomato Basil Soup",
        desc: "Smooth and comforting tomato soup with fresh basil",
        img: "./Assets/Images/Recipe-13.jpg",
        difficulty: "easy",
        cuisine: "italian",
        rating: 4.4,
        reviews: 215,
        prep: "10 min",
        cook: "25 min",
        servings: "4 people",
        ingredients: [
            "800g canned crushed tomatoes",
            "1 onion, chopped",
            "3 garlic cloves, minced",
            "500ml vegetable broth",
            "2 tbsp olive oil",
            "Fresh basil leaves",
            "100ml cream",
            "Salt and black pepper"
        ],
        instructions: [
            "Heat the oil in a pot and cook the onion until soft.",
            "Add the garlic and stir for 30 seconds.",
            "Add the tomatoes and broth, then simmer for 15-20 minutes.",
            "Add the basil and blend until smooth using a hand blender.",
            "Stir in the cream and season with salt and pepper.",
            "Serve hot with a drizzle of olive oil and toasted bread."
        ],
        nutrition: {
            calories: "210 kcal",
            protein: "5g",
            carbs: "22g",
            fat: "12g",
            fiber: "5g",
            sodium: "640mg"
        },
        tips: [
            "A pinch of sugar balances the acidity of the tomatoes",
            "Add the basil at the end to keep its fresh flavor",
            "Skip the cream for a lighter, vegan version",
            "Serve with a grilled cheese sandwich for the classic combo"
        ]
    },
    // Recipe 14
    {
        name: "Shrimp Fried Rice",
        desc: "Savory fried rice with juicy shrimp, eggs and vegetables",
        img: "./Assets/Images/Recipe-14.jpg",
        difficulty: "easy",
        cuisine: "asian",
        rating: 4.5,
        reviews: 289,
        prep: "15 min",
        cook: "15 min",
        servings: "4 people",
        ingredients: [
            "3 cups cooked rice, cooled",
            "300g shrimp, peeled",
            "2 eggs",
            "1 cup frozen peas and carrots",
            "3 tbsp soy sauce",
            "2 garlic cloves, minced",
            "2 spring onions, sliced",
            "2 tbsp vegetable oil"
        ],
        instructions: [
            "Heat a little oil in a wok and cook the shrimp for 2-3 minutes, then set aside.",
            "Scramble the eggs in the same pan and break them into small pieces.",
            "Add more oil, then the garlic, peas, and carrots, and cook for 2 minutes.",
            "Add the cold rice and stir fry on high heat for 3-4 minutes.",
            "Pour in the soy sauce and return the shrimp to the pan.",
            "Toss everything together, top with spring onions, and serve."
        ],
        nutrition: {
            calories: "450 kcal",
            protein: "26g",
            carbs: "62g",
            fat: "11g",
            fiber: "3g",
            sodium: "960mg"
        },
        tips: [
            "Use day-old cold rice so the grains don't turn mushy",
            "Keep the heat high for that classic wok flavor",
            "Add the soy sauce around the edges of the pan for better flavor",
            "Don't overcook the shrimp, they turn rubbery fast"
        ]
    },
    // Recipe 15
    {
        name: "Mac and Cheese",
        desc: "Creamy baked macaroni with a golden cheesy crust",
        img: "./Assets/Images/Recipe-15.jpg",
        difficulty: "easy",
        cuisine: "american",
        rating: 4.6,
        reviews: 402,
        prep: "10 min",
        cook: "30 min",
        servings: "4 people",
        ingredients: [
            "300g macaroni",
            "3 tbsp butter",
            "3 tbsp flour",
            "500ml milk",
            "250g grated cheddar cheese",
            "50g breadcrumbs",
            "1/2 tsp mustard powder",
            "Salt and black pepper"
        ],
        instructions: [
            "Boil the macaroni until just tender, then drain.",
            "Melt the butter in a pot, add the flour, and stir for 1 minute.",
            "Slowly pour in the milk while whisking until the sauce thickens.",
            "Stir in two-thirds of the cheese, the mustard, salt, and pepper.",
            "Mix in the macaroni, pour into a baking dish, and top with cheese and breadcrumbs.",
            "Bake at 190°C for 15-20 minutes until golden and bubbly."
        ],
        nutrition: {
            calories: "620 kcal",
            protein: "26g",
            carbs: "64g",
            fat: "28g",
            fiber: "3g",
            sodium: "780mg"
        },
        tips: [
            "Undercook the pasta slightly since it keeps cooking in the oven",
            "Use freshly grated cheese for a smoother sauce",
            "Add the milk slowly to avoid lumps",
            "A pinch of mustard powder boosts the cheese flavor"
        ]
    }
];

function renderRecipe(recipe) {
    document.getElementById("recipeImg").src = recipe.img;
    document.getElementById("recipeImg").alt = recipe.name;
    document.getElementById("rating").innerHTML = recipe.rating;
    document.getElementById("reviews").innerHTML = `(${recipe.reviews} reviews)`;
    document.getElementById("prepTime").innerHTML = recipe.prep;
    document.getElementById("cookTime").innerHTML = recipe.cook;
    document.getElementById("servings").innerHTML = recipe.servings;
    document.getElementById("difficulty").innerHTML = recipe.difficulty;
    document.getElementById("cuisine").innerHTML = recipe.cuisine;
    document.getElementById("recipeName").innerHTML = recipe.name;
    document.getElementById("recipeDesc").innerHTML = recipe.desc;
    document.getElementById("calories").innerHTML = recipe.nutrition.calories;
    document.getElementById("protein").innerHTML = recipe.nutrition.protein;
    document.getElementById("carbs").innerHTML = recipe.nutrition.carbs;
    document.getElementById("fat").innerHTML = recipe.nutrition.fat;
    document.getElementById("fiber").innerHTML = recipe.nutrition.fiber;
    document.getElementById("sodium").innerHTML = recipe.nutrition.sodium;


    var ingredientsHTML = "";
    for (let i = 0; i < recipe.ingredients.length; i++) {
        ingredientsHTML += `
            <li class="d-flex align-items-center gap-3 mb-3">
                <span class="number badge rounded-circle d-flex align-items-center justify-content-center fw-bold fs-12">${i + 1}</span>
                <span class="text-secondary-emphasis fs-6">${recipe.ingredients[i]}</span>
            </li>`;
    }
    document.getElementById("ingredientsList").innerHTML = ingredientsHTML;

    var instructionsHTML = "";
    for (let i = 0; i < recipe.instructions.length; i++) {
        instructionsHTML += `
            <li class="d-flex align-items-center gap-3 mb-3 mt-4">
                <span class="instructions-number badge rounded-4 d-flex align-items-center justify-content-center fw-bold fs-5">${i + 1}</span>
                <span class="text-secondary-emphasis fs-6">${recipe.instructions[i]}</span>
            </li>`;
    }
    document.getElementById("instructionsList").innerHTML = instructionsHTML;

    var tipsHTML = "";
    for (let i = 0; i < recipe.tips.length; i++) {
        tipsHTML += `
            <li class="tip-item d-flex align-items-center gap-3 p-4 rounded-4 mb-3">
                <i class="tip-check fa-solid fa-check rounded-circle d-flex align-items-center justify-content-center"></i>
                <span class="text-secondary-emphasis">${recipe.tips[i]}</span>
            </li>`;
    }
    document.getElementById("tipsList").innerHTML = tipsHTML;
}


var lastIndex = localStorage.getItem("lastRecipeIndex");
var currentIndex = Math.floor(Math.random() * recipes.length);


while (currentIndex === Number(lastIndex)) {
    currentIndex = Math.floor(Math.random() * recipes.length);
}

localStorage.setItem("lastRecipeIndex", currentIndex);
renderRecipe(recipes[currentIndex]);


function tryAnotherRecipe() {
    var newIndex = Math.floor(Math.random() * recipes.length);

    while (newIndex === currentIndex) {
        newIndex = Math.floor(Math.random() * recipes.length);
    }

    currentIndex = newIndex;
    localStorage.setItem("lastRecipeIndex", currentIndex);
    renderRecipe(recipes[currentIndex]);
}