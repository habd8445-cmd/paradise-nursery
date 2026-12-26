import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);



const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRrbE8PRSsqms0x1sTQcugpxSaPfsMtKxnsvbY1tWTUVwskfXj_TLmZtnafUwLGqzli__hoYwymeNx1hGM",
        description: "Produces oxygen at night, improving air quality.",
        cost: "$15"
      },
      {
        name: "Spider Plant",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRtavujIKSBU9jG7fNInN9Jq3rWvw5T2giI4HwtlxOpiSrt0q6eIjigfGjVgANrhOYPB5qHtWunWGu9Xv0",
        description: "Filters formaldehyde and xylene from the air.",
        cost: "$12"
      },
      {
        name: "Peace Lily",
        image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcS2xdZVgOIRaWGZu71jGssOc-85wl1K338xEm_bqwBYC2V6zh6DIWCKDORsdQf_BKM_etbOqdeuc359xVU",
        description: "Removes mold spores and purifies the air.",
        cost: "$18"
      },
      {
        name: "Boston Fern",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRRxKjf8qsIQiVDh25Q-MeD3SiGL9aU7hHAaZXNC-GY1LWeM4Tkr8yIrq2SDzgSZ2AEt9TbsKN1Np40dRg",
        description: "Adds humidity to the air and removes toxins.",
        cost: "$20"
      },
      {
        name: "Rubber Plant",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRvTtXy9TZ_t2BRarAzzSkzHUi5E3yWSNA9a_wO0AJxaF_Jcw-TyWqU2GzSkNqBnJooBmBXH8ABG0mK6DQ",
        description: "Easy to care for and effective at removing toxins.",
        cost: "$17"
      },
      {
        name: "Aloe Vera",
        image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcS3QmCboFcrljZ7cIECBD-qfRDAkaR4nqD85L6dPvwX6PdL_gxaBshluaE5rPc9Add4eh_HU_VG9L5vLVo",
        description: "Purifies the air and has healing properties for skin.",
        cost: "$14"
      }
    ]
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSPC2MyzyELk7wqGX-RVlptx-tUv53QYF7HWKOGWWcwrZ4CSKf0pMOHqKDYdiKIl91RW1MKkuc8D1FI5AE",
        description: "Calming scent, used in aromatherapy.",
        cost: "$20"
      },
      {
        name: "Jasmine",
        image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSkNlkGggQSvjq6876dFb1mtl1khrpkt4wGODzR4shyi3j91YjTLFTviRLJ0jPv0MFaMLvL7uJSx3jroTY",
        description: "Sweet fragrance, promotes relaxation.",
        cost: "$18"
      },
      {
        name: "Rosemary",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTk0YgE47exL4PGOzPL0OEuK69nACFt0k6z6jG0y--uE7nsb7cKACIKEUocUD7cxS79xtkUJcQgISYOEg8",
        description: "Invigorating scent, often used in cooking.",
        cost: "$15"
      },
      {
        name: "Mint",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSn_zvrp1Ms76IFl-6CY5DfU7esmzJ7IjeglXh3Jt5tIep4Oo9hArxI_sOh61tI26QbV9zVxe7vTeXVLMs",
        description: "Refreshing aroma, used in teas and cooking.",
        cost: "$12"
      },
      {
        name: "Lemon Balm",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSgKuYFjEYQPJtyq9iQcp0Q8AjHWpKVXUBQReC_TBZyR7hRZuBQ4t2VJ9fY6ifrKQGH3iOpfuwBw44gjrc",
        description: "Citrusy scent, relieves stress and promotes sleep.",
        cost: "$14"
      },
      {
        name: "Hyacinth",
        image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSEmfhcg30ZIjOl0iENK7oFRqMDefaubMJ3IpbGahhO1E0yGHTiAHWd2FdACCzLJCYxEDtN7_K3NSCxi5o",
        description: "Beautiful flowering plant known for its fragrant.",
        cost: "$22"
      }
    ]
  },
  {
    category: "Insect Repellent Plants",
    plants: [
      {
        name: "Oregano",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcTTY4KTFmDlvzewYV_Fc5-NCYgsRT0DLY2r0Sy5TGG9ihYi6jJSZ3kx-1Q6CuCfiq6Mik8d1XjLQykavwo",
        description: "Contains compounds that deter certain insects.",
        cost: "$10"
      },
      {
        name: "Marigold",
        image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcTmGaEhBBbegkusapS-753JY1VVJZtEvA1V25EwONx8cKIotM8o-laDShLHEkxap5eWv3YlhlTBPq5NClE",
        description: "Natural insect repellent, adds color to the garden.",
        cost: "$8"
      },
      {
        name: "Geraniums",
        image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcRuNnpF2fgdpOsiNyR-di_FU1EY5jSQfGz3ox-SKFcqdto2YxVC3yfZe2RavRw0YHIgUwTrffV6j5ml8vs",
        description: "Known for their insect-repelling properties.",
        cost: "$20"
      },
      {
        name: "Basil",
        image: "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRuzt78NLmdx6Ekak3PWxFEm6OY0p3Pj_ZxqvOldXCmk0RSGHffG4-uM7Yd252Jw1A9uG1OuT3yCwlertA",
        description: "Repels flies and mosquitoes, also used in cooking.",
        cost: "$9"
      },
      {
        name: "Catnip",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQoJgcaR8xKhYwEpB50vZRii4LjYXy8um40hLyk8HT4stkuO0sZfOavUyu5liGcgwFT7v7ZFb0bJ_pH2mw",
        description: "Repels mosquitoes and attracts cats.",
        cost: "$13"
      },
      {
        name: "Citronella",
        image: "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSvsQX1T2UP66DWjsmBU4FcYRN5AXfaQ2y9Wi54NwF81QvwZ11a95knryQ05tKv4-pbD2w604dibgGOdjo",
        description: "Famous for keeping mosquitoes away outdoors.",
        cost: "$16"
      }
    ]
  }
];



  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', backgroundColor: '#4CAF50', color: 'white' }}>
        <div onClick={onHomeClick} style={{ cursor: 'pointer' }}>
          <h3>Paradise Nursery</h3>
          <i>Where Green Meets Serenity</i>
        </div>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <a href="#home" onClick={(e) => { e.preventDefault(); onHomeClick(); }} style={{ color: 'white', textDecoration: 'none', fontSize: '18px' }}>Home</a>
          <a href="#plants" onClick={(e) => { e.preventDefault(); setShowCart(false); }} style={{ color: 'white', textDecoration: 'none', fontSize: '18px' }}>Plants</a>
          <a href="#cart" onClick={(e) => { e.preventDefault(); setShowCart(true); }} style={{ color: 'white', textDecoration: 'none', fontSize: '18px', position: 'relative' }}>
            🛒 Cart ({totalItemsCount})
          </a>
        </div>
      </nav>

      {/* Main Content */}
      {!showCart ? (
        <div style={{ padding: '20px' }}>
          {plantsArray.map((categoryObj, idx) => (
            <div key={idx} style={{ marginBottom: '40px' }}>
              <h2 style={{ textAlign: 'center', margin: '20px 0', borderBottom: '2px solid #4CAF50', paddingBottom: '10px' }}>
                {categoryObj.category}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                {categoryObj.plants.map((plant, plantIdx) => (
                  <div key={plantIdx} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', textAlign: 'center', backgroundColor: '#fff' }}>
                    <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '5px' }} />
                    <h3 style={{ margin: '10px 0' }}>{plant.name}</h3>
                    <p style={{ color: '#4CAF50', fontWeight: 'bold', fontSize: '18px' }}>{plant.cost}</p>
                    <p style={{ fontSize: '14px', color: '#666', margin: '10px 0' }}>{plant.description}</p>
                    <button
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                      style={{
                        padding: '10px 20px',
                        backgroundColor: addedToCart[plant.name] ? '#ccc' : '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: addedToCart[plant.name] ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
