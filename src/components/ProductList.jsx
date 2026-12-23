import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartCount, selectCartItems } from '../redux/CartSlice';
import { formatPrice } from '../format';
import './ProductList.css';

import snake from '../assets/snake.webp';
import peace from '../assets/peace.webp';
import spider from '../assets/spider.webp';
import rubber from '../assets/rubber.webp';
import pothos from '../assets/pothos.webp';
import zz from '../assets/zz.webp';
import lavender from '../assets/lavender.webp';
import rosemary from '../assets/rosemary.webp';
import mint from '../assets/mint.webp';
import basil from '../assets/basil.webp';
import jasmine from '../assets/jasmine.webp';
import lemon from '../assets/lemon.webp';
import aloe from '../assets/aloe.webp';
import jade from '../assets/jade.webp';
import echeveria from '../assets/echeveria.webp';
import cactus from '../assets/cactus.webp';
import haworthia from '../assets/haworthia.webp';
import pearls from '../assets/pearls.webp';

export const plantCategories = [
  {
    category: 'Indoor foliage',
    description: 'Lush leaves for your living spaces.',
    plants: [
      { id: 'snake', name: 'Snake Plant', description: 'Upright, sculptural leaves that thrive with minimal watering.', price: 15, image: snake },
      { id: 'peace', name: 'Peace Lily', description: 'Elegant white blooms and glossy emerald foliage.', price: 20, image: peace },
      { id: 'spider', name: 'Spider Plant', description: 'Arching striped leaves, ideal for a shelf or hanging basket.', price: 12, image: spider },
      { id: 'rubber', name: 'Rubber Plant', description: 'Bold dark-green leaves give any room a tropical feel.', price: 24, image: rubber },
      { id: 'pothos', name: 'Golden Pothos', description: 'A fast-growing trailing vine with golden-green leaves.', price: 14, image: pothos },
      { id: 'zz', name: 'ZZ Plant', description: 'Glossy stems and leaves suited to low-maintenance interiors.', price: 22, image: zz }
    ]
  },
  {
    category: 'Fragrant & culinary plants',
    description: 'Fresh scents and a touch of green for bright windowsills.',
    plants: [
      { id: 'lavender', name: 'Lavender', description: 'Delicate purple flowers with a classic floral fragrance.', price: 18, image: lavender },
      { id: 'rosemary', name: 'Rosemary', description: 'A fragrant evergreen herb with slender needle-like leaves.', price: 13, image: rosemary },
      { id: 'mint', name: 'Mint', description: 'A refreshing, leafy herb for a sunny kitchen window.', price: 9, image: mint },
      { id: 'basil', name: 'Basil', description: 'Fragrant green leaves that bring fresh flavor to the kitchen.', price: 10, image: basil },
      { id: 'jasmine', name: 'Jasmine', description: 'Delicate white flowers with a sweet, inviting scent.', price: 21, image: jasmine },
      { id: 'lemon', name: 'Lemon Balm', description: 'Soft green leaves with a gentle citrus aroma.', price: 11, image: lemon }
    ]
  },
  {
    category: 'Succulents & cacti',
    description: 'Compact, distinctive plants for sunny spots.',
    plants: [
      { id: 'aloe', name: 'Aloe Vera', description: 'Fleshy pointed leaves and a striking silhouette.', price: 14, image: aloe },
      { id: 'jade', name: 'Jade Plant', description: 'A miniature branching succulent with rounded green leaves.', price: 16, image: jade },
      { id: 'echeveria', name: 'Echeveria', description: 'A symmetrical rosette with dusty blue-green leaves.', price: 12, image: echeveria },
      { id: 'cactus', name: 'Barrel Cactus', description: 'A round desert cactus with distinctive golden spines.', price: 17, image: cactus },
      { id: 'haworthia', name: 'Zebra Haworthia', description: 'Compact pointed leaves decorated with white stripes.', price: 13, image: haworthia },
      { id: 'pearls', name: 'String of Pearls', description: 'Cascading strands of tiny bead-like succulent leaves.', price: 19, image: pearls }
    ]
  }
];

export function Navbar({ navigate, currentPage }) {
  const cartCount = useSelector(selectCartCount);
  return (
    <header className="navbar">
      <button className="nav-brand" onClick={() => navigate('home')}>
        <span className="brand-mark">✦</span>
        <span>Paradise Nursery</span>
      </button>
      <nav aria-label="Main navigation">
        <button onClick={() => navigate('home')} className={currentPage === 'home' ? 'active' : ''}>Home</button>
        <button onClick={() => navigate('plants')} className={currentPage === 'plants' ? 'active' : ''} aria-current={currentPage === 'plants' ? 'page' : undefined}>Plants</button>
        <button onClick={() => navigate('cart')} className={currentPage === 'cart' ? 'active cart-link' : 'cart-link'} aria-current={currentPage === 'cart' ? 'page' : undefined} aria-label={`Cart, ${cartCount} items`}>
          <span className="cart-icon" aria-hidden="true">🛒</span> Cart
          <span className="cart-count" aria-live="polite">{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}

export default function ProductList({ navigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  return (
    <>
      <Navbar navigate={navigate} currentPage="plants" />
      <main className="catalog page-shell">
        <div className="page-heading">
          <h1>Find your perfect plant</h1>
          <p>Explore our collection of 18 plants for your home.</p>
        </div>
        <nav className="category-links" aria-label="Plant categories">
          {plantCategories.map((group, index) => (
            <a key={group.category} href={`#category-${index}`}>{group.category}</a>
          ))}
        </nav>
        {plantCategories.map((group, index) => (
          <section key={group.category} className="plant-category" id={`category-${index}`}>
            <div className="category-heading">
              <h2>{group.category}</h2>
              <p>{group.description}</p>
            </div>
            <div className="plant-grid">
              {group.plants.map(plant => {
                const isAdded = cartItems.some(item => item.id === plant.id);
                return (
                  <article className="plant-card" key={plant.id}>
                    <img className="plant-image" src={plant.image} alt={plant.name + ' in a pot'} loading="lazy" />
                    <div className="plant-card-body">
                      <div className="plant-title">
                        <h3>{plant.name}</h3>
                        <span className="plant-price">{formatPrice(plant.price)}</span>
                      </div>
                      <p>{plant.description}</p>
                      <button
                        className="primary-button add-to-cart-button"
                        disabled={isAdded}
                        onClick={() => dispatch(addItem(plant))}
                      >
                        {isAdded ? '✓ Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
      <footer>Paradise Nursery · A little greener, every day.</footer>
    </>
  );
}
