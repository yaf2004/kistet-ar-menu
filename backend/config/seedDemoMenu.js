/**
 * Seeds a standalone, pitch-ready sample restaurant and menu.
 * Safe to run more than once: only missing records are inserted.
 * Existing restaurant settings and existing menu items are never overwritten.
 *
 * Run from /backend: npm run seed:demo
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');
const MenuCategory = require('../models/MenuCategory');
const MenuItem = require('../models/MenuItem');

const MODEL_BASE = 'https://models.vinish.dev/food';
const categories = [
  { name: 'Ethiopian Classics', description: 'Beloved dishes rooted in the flavours and traditions of Ethiopia.', sort_order: 1 },
  { name: 'From the Kitchen', description: 'Comforting favourites, prepared fresh to order.', sort_order: 2 },
  { name: 'Bakery & Breakfast', description: 'A slow morning, a fresh bake, and a good cup of coffee.', sort_order: 3 },
  { name: 'Desserts', description: 'A little something sweet to finish.', sort_order: 4 },
  { name: 'Drinks', description: 'Fresh, bright and carefully brewed.', sort_order: 5 }
];

const dishes = [
  { category: 'Ethiopian Classics', name: 'Doro Wat', price: 620, sort_order: 1, is_featured: true, description: 'Slow-simmered chicken in a deep, berbere-spiced onion sauce, served with a tender egg and fresh injera. Rich, warming and made for sharing.', ingredients: 'Chicken, red onion, berbere, niter kibbeh, garlic, ginger, egg and injera.', allergens: ['Egg', 'Gluten'], tags: ['Traditional', 'Spicy', 'Signature', 'Serves 1'], image_url: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Ethiopian Classics', name: 'Siga Tibs', price: 690, sort_order: 2, is_featured: true, description: 'Tender beef cubes sautéed over high heat with rosemary, onions, peppers and a touch of awaze. Served sizzling with injera.', ingredients: 'Beef, onion, green pepper, rosemary, garlic, awaze, niter kibbeh and injera.', allergens: ['Gluten'], tags: ['High protein', 'Mild heat', 'Serves 1'], image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Ethiopian Classics', name: 'Kitfo', price: 720, sort_order: 3, description: 'Finely minced premium beef seasoned with mitmita and spiced clarified butter, served with ayib and gomen. Choose leb leb or fully cooked.', ingredients: 'Beef, mitmita, niter kibbeh, ayib cheese and collard greens.', allergens: ['Dairy'], tags: ['Traditional', 'Raw/rare option', 'Gluten-free'], image_url: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Ethiopian Classics', name: 'Beyaynetu', price: 480, sort_order: 4, description: 'A colourful vegetarian platter of shiro, misir, gomen, tikil gomen and fresh salad arranged over soft injera. A generous taste of the Ethiopian table.', ingredients: 'Injera, chickpeas, lentils, collard greens, cabbage, carrot, tomato and traditional spices.', allergens: ['Gluten'], tags: ['Vegetarian', 'Vegan option', 'Best for sharing'], image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Ethiopian Classics', name: 'Shiro Tegamino', price: 390, sort_order: 5, description: 'Silky chickpea stew simmered with berbere, garlic and slow-cooked onions, finished with a little olive oil. Served bubbling hot with injera.', ingredients: 'Ground chickpeas, onion, garlic, berbere, tomato and olive oil.', allergens: ['Gluten'], tags: ['Vegan', 'Comfort food', 'Mild to medium'], image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Ethiopian Classics', name: 'Firfir', price: 360, sort_order: 6, description: 'Torn pieces of injera tossed in a fragrant, gently tangy berbere and tomato sauce, finished with fresh herbs. A classic Ethiopian breakfast or light meal.', ingredients: 'Injera, berbere, tomato, onion, garlic and olive oil.', allergens: ['Gluten'], tags: ['Vegan', 'Traditional', 'Breakfast'], image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85' },
  { category: 'From the Kitchen', name: 'Kistet House Burger', price: 590, sort_order: 1, is_featured: true, description: 'A juicy grilled beef patty with aged cheddar, crisp lettuce, tomato, house pickles and our signature sauce in a toasted brioche bun. Served with golden fries.', ingredients: 'Beef patty, brioche bun, cheddar, lettuce, tomato, pickles, house sauce and potatoes.', allergens: ['Gluten', 'Dairy', 'Egg', 'Mustard'], tags: ['Bestseller', 'Served with fries', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/burger.glb' },
  { category: 'From the Kitchen', name: 'Margherita Pizza', price: 540, sort_order: 2, description: 'A hand-stretched base topped with tomato, fresh mozzarella and fragrant basil, baked until the crust is beautifully blistered.', ingredients: 'Wheat flour, tomato, mozzarella, basil, olive oil and yeast.', allergens: ['Gluten', 'Dairy'], tags: ['Vegetarian', 'Wood-fired style', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/pizza.glb' },
  { category: 'From the Kitchen', name: 'Crispy Golden Fries', price: 190, sort_order: 3, description: 'Double-cooked potato fries with a crisp golden outside and fluffy centre. Served with our house tomato dip.', ingredients: 'Potatoes, vegetable oil, sea salt and tomato dip.', allergens: [], tags: ['Vegetarian', 'Vegan', 'Side dish', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/fries.glb' },
  { category: 'From the Kitchen', name: 'Creamy Chicken Alfredo', price: 560, sort_order: 4, description: 'Silky fettuccine folded through a parmesan cream sauce with pan-seared chicken, cracked black pepper and fresh parsley.', ingredients: 'Fettuccine, chicken, cream, parmesan, butter, garlic and parsley.', allergens: ['Gluten', 'Dairy'], tags: ['Comfort food', 'Contains dairy'], image_url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Bakery & Breakfast', name: 'Buttermilk Pancake Stack', price: 340, sort_order: 1, description: 'A stack of fluffy buttermilk pancakes with whipped butter, maple syrup and fresh seasonal berries.', ingredients: 'Wheat flour, buttermilk, egg, butter, maple syrup and berries.', allergens: ['Gluten', 'Dairy', 'Egg'], tags: ['Breakfast', 'Vegetarian', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/pancakes.glb' },
  { category: 'Bakery & Breakfast', name: 'Macchiato & Butter Croissant', price: 220, sort_order: 2, description: 'A freshly pulled Ethiopian espresso macchiato paired with a flaky, golden butter croissant. A simple café favourite.', ingredients: 'Ethiopian coffee, milk, wheat flour, butter and yeast.', allergens: ['Dairy', 'Gluten'], tags: ['Coffee', 'Breakfast', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/coffee-croissant.glb' },
  { category: 'Desserts', name: 'Strawberry Layer Cake', price: 290, sort_order: 1, is_featured: true, description: 'Soft vanilla sponge layered with fresh strawberry compote and lightly whipped cream, finished with seasonal berries.', ingredients: 'Wheat flour, egg, butter, cream, sugar, vanilla and strawberries.', allergens: ['Gluten', 'Dairy', 'Egg'], tags: ['Sweet', 'Vegetarian', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/layer-cake.glb' },
  { category: 'Desserts', name: 'Two-Scoop Ice Cream', price: 210, sort_order: 2, description: 'Two generous scoops of your choice, served in a crisp waffle cone. Ask about today’s flavours.', ingredients: 'Milk, cream, sugar, egg yolk and selected flavour ingredients.', allergens: ['Dairy', 'Egg', 'Gluten'], tags: ['Chilled', 'Choose your flavour', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/ice-cream-cone.glb' },
  { category: 'Desserts', name: 'Assorted Donut Trio', price: 240, sort_order: 3, description: 'Three soft, freshly glazed donuts: classic sugar, chocolate drizzle and strawberry sprinkle.', ingredients: 'Wheat flour, milk, egg, butter, sugar, chocolate and strawberry glaze.', allergens: ['Gluten', 'Dairy', 'Egg', 'Soy'], tags: ['Shareable', 'Sweet', '3D + AR'], image_url: 'https://images.unsplash.com/photo-1575549594752-990b7b2b2e98?auto=format&fit=crop&w=1200&q=85', model_3d_url: MODEL_BASE + '/donuts.glb' },
  { category: 'Drinks', name: 'Traditional Ethiopian Coffee', price: 95, sort_order: 1, description: 'Freshly roasted and brewed Ethiopian coffee with a fragrant aroma and a smooth, lingering finish. Served in the traditional style.', ingredients: '100% Ethiopian Arabica coffee and water.', allergens: [], tags: ['Ethiopian origin', 'Hot drink', 'Vegan'], image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85' },
  { category: 'Drinks', name: 'Fresh Mango Juice', price: 160, sort_order: 2, description: 'Ripe mango blended to order with a splash of citrus. Bright, naturally sweet and served chilled.', ingredients: 'Fresh mango, lime and filtered water.', allergens: [], tags: ['Freshly made', 'Vegan', 'No added sugar'], image_url: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=1200&q=85' }
];

async function main() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/kistet-ar-menu';
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');

  let restaurant = await Restaurant.findOne({ slug: 'kistet-table-demo' });
  if (!restaurant) {
    restaurant = await Restaurant.create({
      name: 'Kistet Table — Demo Kitchen',
      slug: 'kistet-table-demo',
      description: 'A contemporary Addis dining room celebrating Ethiopian favourites and global comfort food. Explore the menu in 3D and bring selected dishes to your table with augmented reality.',
      address: 'Bole, Addis Ababa, Ethiopia',
      currency: 'Br ',
      theme_primary_color: '#b77945',
      theme_bg_color: '#faf7f2',
      theme_card_color: '#ffffff',
      theme_text_color: '#29231f',
      theme_font: 'serif',
      active: true
    });
    console.log('Created demo restaurant');
  } else {
    console.log('Demo restaurant already exists; preserving its settings');
  }

  const categoryIds = {};
  for (const category of categories) {
    let record = await MenuCategory.findOne({ restaurant: restaurant._id, name: category.name });
    if (!record) record = await MenuCategory.create({ restaurant: restaurant._id, ...category, is_active: true });
    categoryIds[category.name] = record._id;
  }

  let created = 0;
  let skipped = 0;
  for (const dish of dishes) {
    const existing = await MenuItem.findOne({ restaurant: restaurant._id, name: dish.name });
    if (existing) { skipped += 1; continue; }
    const { category, ...fields } = dish;
    await MenuItem.create({
      restaurant: restaurant._id,
      category_id: categoryIds[category],
      ...fields,
      is_available: true,
      ar_enabled: Boolean(fields.model_3d_url)
    });
    created += 1;
  }

  console.log('Demo menu ready: ' + created + ' items added, ' + skipped + ' existing items preserved.');
  console.log('Public menu: /menu/' + restaurant.slug);
  console.log('3D models: CC BY 4.0 — vinish.dev/free-3d-models/ (credit required).');
}

main()
  .catch((error) => {
    console.error('Demo menu seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
