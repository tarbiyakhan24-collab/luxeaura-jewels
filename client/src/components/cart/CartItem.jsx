import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/formatPrice';
import { getImageUrl } from '../../utils/helpers';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-4 py-4 border-b border-luxury-gray/10 last:border-0">
      {/* Image */}
      <Link to={`/product/${item._id}`} className="flex-shrink-0">
        <img
          src={getImageUrl(item.images?.[0])}
          alt={item.name}
          className="w-20 h-24 object-cover"
        />
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <Link to={`/product/${item._id}`} className="font-serif text-sm text-luxury-dark hover:text-gold-500 transition-colors line-clamp-2">
          {item.name}
        </Link>
        <p className="font-sans text-xs text-luxury-gray mt-1">{item.category}</p>
        <p className="font-serif text-base text-luxury-dark mt-2">{formatPrice(item.price)}</p>

        {/* Quantity controls */}
        <div className="flex items-center gap-3 mt-3">
          <div className="flex items-center border border-luxury-gray/20">
            <button
              onClick={() => {
                if (item.quantity <= 1) dispatch(removeFromCart(item._id));
                else dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }));
              }}
              className="w-7 h-7 flex items-center justify-center hover:bg-luxury-cream transition-colors text-luxury-gray hover:text-luxury-dark"
            >
              <Minus size={12} />
            </button>
            <span className="w-8 text-center font-sans text-xs text-luxury-dark">{item.quantity}</span>
            <button
              onClick={() => {
                if (item.quantity < item.stock) dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }));
              }}
              disabled={item.quantity >= item.stock}
              className="w-7 h-7 flex items-center justify-center hover:bg-luxury-cream transition-colors text-luxury-gray hover:text-luxury-dark disabled:opacity-30"
            >
              <Plus size={12} />
            </button>
          </div>

          <button
            onClick={() => dispatch(removeFromCart(item._id))}
            className="ml-auto text-luxury-gray/50 hover:text-red-500 transition-colors"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
