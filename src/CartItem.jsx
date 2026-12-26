import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => {
      const unitPrice = parseFloat(item.cost.substring(1));
      return total + unitPrice * item.quantity;
    }, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const calculateTotalCost = (item) => {
    const unitPrice = parseFloat(item.cost.substring(1));
    return unitPrice * item.quantity;
  };

  const handleCheckoutShopping = () => {
    alert('Functionality to be added for future reference - Coming Soon!');
  };

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', padding: '20px', textAlign: 'center' }}>
      <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
      <div>
        {cart.map((item) => (
          <div key={item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #ddd', padding: '15px', margin: '15px 0', borderRadius: '8px', backgroundColor: '#fff' }}>
            <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }} />
            <div style={{ textAlign: 'left', flex: 1, marginLeft: '20px' }}>
              <h3>{item.name}</h3>
              <p>Unit Price: {item.cost}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
                <button onClick={() => handleDecrement(item)} style={{ padding: '5px 10px' }}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncrement(item)} style={{ padding: '5px 10px' }}>+</button>
              </div>
              <p style={{ fontWeight: 'bold' }}>Total: ${calculateTotalCost(item)}</p>
              <button
                onClick={() => handleRemove(item)}
                style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', marginTop: '5px' }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center' }}>
        <button
          onClick={(e) => onContinueShopping(e)}
          style={{ padding: '12px 25px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', width: '250px' }}
        >
          Continue Shopping
        </button>
        <button
          onClick={handleCheckoutShopping}
          style={{ padding: '12px 25px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', width: '250px' }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
