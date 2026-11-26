
// A component must return a single parent element.
// <> </> is a React Fragment used to group multiple elements.
// Component names must start with a capital letter.
// All JSX tags must be properly closed.
// A JavaScript function returning JSX can be a component.


// STEP 1: Create Hello component
// Receive book details through props.
 function hello (args){
  <>
  <img src={args.image} alt={args.name} width="150" />
  <h1>{args.name}</h1>
  <h2>{args.author}</h2>
  <h3>₹{args.price}</h3>
  <p>Rating: ⭐ {args.rating}</p>
  </>
 }

function Hello({ name, author, price, rating, image }) {
  return (
    <div>
      <img src={image} alt={name} width="150" />

      <h1>{name}</h1>
      <h2>{author}</h2>
      <h3>₹{price}</h3>
      <p>Rating: ⭐ {rating}</p>
    </div>
  );
}


// STEP 2: Create App component
export default function App() {

  // FIX 1: Use [] to store multiple book objects.
  // Previously, you used {} and separated objects with commas.
  // That is invalid JavaScript syntax.

  const books = [
    {
      id: 1,
      name: "Atomic Habits",
      author: "James Clear",
      price: 499,
      rating: 4.8,
      image: "https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL.jpg"
    },
    {
      id: 2,
      name: "The Psychology of Money",
      author: "Morgan Housel",
      price: 299,
      rating: 4.7,
      image: "https://images-na.ssl-images-amazon.com/images/I/81cpDaCJJCL.jpg"
    },
    {
      id: 3,
      name: "Rich Dad Poor Dad",
      author: "Robert T. Kiyosaki",
      price: 350,
      rating: 4.6,
      image: "https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg"
    },
    {
      id: 4,
      name: "The Alchemist",
      author: "Paulo Coelho",
      price: 250,
      rating: 4.5,
      image: "https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg"
    },
    {
      id: 5,
      name: "Ikigai",
      author: "Héctor García and Francesc Miralles",
      price: 299,
      rating: 4.4,
      image: "https://images-na.ssl-images-amazon.com/images/I/71tbalAHYCL.jpg"
    },
    {
      id: 6,
      name: "Deep Work",
      author: "Cal Newport",
      price: 399,
      rating: 4.6,
      image: "https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg"
    },
    {
      id: 7,
      name: "The 5 AM Club",
      author: "Robin Sharma",
      price: 399,
      rating: 4.3,
      image: "https://images-na.ssl-images-amazon.com/images/I/71zytzrg6lL.jpg"
    },
    {
      id: 8,
      name: "Think and Grow Rich",
      author: "Napoleon Hill",
      price: 199,
      rating: 4.5,
      image: "https://images-na.ssl-images-amazon.com/images/I/71UypkUjStL.jpg"
    },
    {
      id: 9,
      name: "The Power of Your Subconscious Mind",
      author: "Joseph Murphy",
      price: 199,
      rating: 4.4,
      image: "https://images-na.ssl-images-amazon.com/images/I/71sBtM3Yi5L.jpg"
    },
    {
      id: 10,
      name: "Can't Hurt Me",
      author: "David Goggins",
      price: 450,
      rating: 4.7,
      image: "https://images-na.ssl-images-amazon.com/images/I/81gTRv2HXrL.jpg"
    }
  ];

  // STEP 3: Return JSX
  return (
    <div>

      <h1>My Book Store</h1>

      {/* FIX 2: Use map() to display all book objects. */}
      {books.map((book) => (

        // FIX 3: Pass book data to Hello component using props.
        <Hello
          key={book.id}
          name={book.name}
          author={book.author}
          price={book.price}
          rating={book.rating}
          image={book.image}
        />

      ))}

    </div>
  );
}
