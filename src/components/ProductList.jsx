import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '../features/cart/CartSlice.jsx'

const categories = [
  {
    name: 'Air Purifying Plants',
    description: 'Freshen your space with leafy favourites.',
    plants: [
      { id: 'peace-lily', name: 'Peace Lily', price: 599, image: 'photo-1593691509543-c55fb32e5cee', description: 'Elegant white blooms and rich green leaves.' },
      { id: 'snake-plant', name: 'Snake Plant', price: 449, image: 'photo-1593482892290-f54927ae2b7b', description: 'A sculptural plant that thrives with little care.' },
      { id: 'spider-plant', name: 'Spider Plant', price: 349, image: 'photo-1572688484438-313a6e50c333', description: 'Arching striped leaves bring a lively touch.' },
      { id: 'areca-palm', name: 'Areca Palm', price: 799, image: 'photo-1597055181300-a8b1e6e2e1e5', description: 'A graceful tropical statement for bright rooms.' },
      { id: 'rubber-plant', name: 'Rubber Plant', price: 699, image: 'photo-1614594975525-e45190c55d0b', description: 'Glossy, deep-green leaves with a bold look.' },
      { id: 'boston-fern', name: 'Boston Fern', price: 499, image: 'photo-1597055181449-5f7a1d8e8b2a', description: 'Soft, feathery fronds add lush texture.' },
    ],
  },
  {
    name: 'Succulents',
    description: 'Small, charming plants with distinctive shapes.',
    plants: [
      { id: 'echeveria', name: 'Echeveria', price: 249, image: 'photo-1509423350716-97f9360b4e09', description: 'A beautiful rosette succulent for sunny spots.' },
      { id: 'jade-plant', name: 'Jade Plant', price: 299, image: 'photo-1509423350716-97f9360b4e09', description: 'A classic succulent with plump oval leaves.' },
      { id: 'haworthia', name: 'Haworthia', price: 279, image: 'photo-1501004318641-b39e6451bec6', description: 'Compact, patterned leaves for a desk or shelf.' },
      { id: 'aloe-vera', name: 'Aloe Vera', price: 329, image: 'photo-1509423350716-97f9360b4e09', description: 'A hardy succulent with upright fleshy leaves.' },
      { id: 'burros-tail', name: "Burro's Tail", price: 399, image: 'photo-1459411552884-841db9b3cc2a', description: 'Trailing stems covered in rounded leaves.' },
      { id: 'zebra-haworthia', name: 'Zebra Haworthia', price: 299, image: 'photo-1485955900006-10f4d324d411', description: 'Distinctive white stripes on compact green leaves.' },
    ],
  },
  {
    name: 'Low Maintenance Plants',
    description: 'Easy-care greenery for busy plant lovers.',
    plants: [
      { id: 'zz-plant', name: 'ZZ Plant', price: 549, image: 'photo-1509423350716-97f9360b4e09', description: 'Shiny leaves and an easygoing nature.' },
      { id: 'pothos', name: 'Golden Pothos', price: 399, image: 'photo-1497250681960-ef046c08a56e', description: 'A trailing favourite with golden-green leaves.' },
      { id: 'monstera', name: 'Monstera Deliciosa', price: 899, image: 'photo-1614594975525-e45190c55d0b', description: 'Iconic split leaves make a statement.' },
      { id: 'philodendron', name: 'Heartleaf Philodendron', price: 449, image: 'photo-1501004318641-b39e6451bec6', description: 'Heart-shaped leaves on graceful trailing vines.' },
      { id: 'dracaena', name: 'Dracaena', price: 649, image: 'photo-1597055181300-a8b1e6e2e1e5', description: 'Upright foliage for a modern interior.' },
      { id: 'cast-iron', name: 'Cast Iron Plant', price: 599, image: 'photo-1497250681960-ef046c08a56e', description: 'A resilient plant with broad, dark leaves.' },
    ],
  },
]

function PlantImage({ image, name }) {
  const imageId = image === 'photo-1509423350716-97f9360b4e09' ? 'photo-1509423350716-97f9360b4e09' : image
  return (
    <img
      src={`https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=700&q=80`}
      alt={name}
      loading="lazy"
    />
  )
}

export default function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const addedIds = new Set(cartItems.map((item) => item.id))

  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow">Find your new favourite</p>
        <h1>Plants for every space</h1>
        <p>Bring home a little more calm, colour, and nature.</p>
      </section>

      {categories.map((category) => (
        <section className="category-section" key={category.name}>
          <div className="category-heading">
            <div>
              <h2>{category.name}</h2>
              <p>{category.description}</p>
            </div>
          </div>
          <div className="plant-grid">
            {category.plants.map((plant) => {
              const isAdded = addedIds.has(plant.id)
              return (
                <article className="plant-card" key={plant.id}>
                  <div className="plant-photo"><PlantImage image={plant.image} name={plant.name} /></div>
                  <div className="plant-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="plant-card-bottom">
                      <strong>₹{plant.price.toLocaleString('en-IN')}</strong>
                      <button
                        className="button button-small"
                        type="button"
                        disabled={isAdded}
                        onClick={() => dispatch(addItem(plant))}
                      >
                        {isAdded ? 'Added ✓' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </main>
  )
}
