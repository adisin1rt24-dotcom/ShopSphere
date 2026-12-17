import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductVisual } from '../components/ProductVisual';
import { useShop } from '../context/ShopContext';
import { getProductById } from '../data/products';

export function CartPage() {
  const { cart, cartSummary, updateCartQuantity, removeFromCart, clearCart } = useShop();

  const itemsWithProducts = cart
    .map((item) => ({
      item,
      product: getProductById(item.productId),
    }))
    .filter((entry): entry is { item: typeof cart[number]; product: NonNullable<ReturnType<typeof getProductById>> } =>
      Boolean(entry.product)
    );

  if (itemsWithProducts.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-100 text-navy-900 flex items-center justify-center">
          <ShoppingBag className="w-7 h-7" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-navy-950">Your shopping cart is empty</h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Browse our electronics, fashion, beauty, and home essentials to build your order.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors"
        >
          Start Shopping
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const remainingForFreeShipping = Math.max(0, 99 - cartSummary.subtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
            Your Bag
          </p>
          <h1 className="mt-1 text-3xl font-bold text-navy-950">Shopping Cart</h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-semibold text-slate-500 hover:text-rose-600 self-start sm:self-auto cursor-pointer"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Line Items */}
        <div className="lg:col-span-8 space-y-4">
          {itemsWithProducts.map(({ item, product }) => (
            <div
              key={`${item.productId}-${item.selectedVariant || 'default'}`}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <Link
                to={`/product/${product.id}`}
                className="w-full sm:w-32 aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 shrink-0"
              >
                <ProductVisual product={product} />
              </Link>

              <div className="flex-1 min-w-0 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {product.brand} · {product.category}
                </p>
                <Link
                  to={`/product/${product.id}`}
                  className="text-base font-bold text-navy-950 hover:text-violet-700 transition-colors block"
                >
                  {product.name}
                </Link>
                {item.selectedVariant && (
                  <p className="text-xs text-slate-500">Option: {item.selectedVariant}</p>
                )}
                <div className="flex items-baseline gap-2 pt-1 tabular-nums">
                  <span className="text-sm font-bold text-navy-900">${product.price} each</span>
                  {product.originalPrice > product.price && (
                    <span className="text-xs text-slate-400 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50 h-9">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${product.name}`}
                    onClick={() =>
                      updateCartQuantity(product.id, item.quantity - 1, item.selectedVariant)
                    }
                    className="w-8 h-full flex items-center justify-center text-slate-600 hover:text-navy-950 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold tabular-nums">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${product.name}`}
                    onClick={() =>
                      updateCartQuantity(product.id, item.quantity + 1, item.selectedVariant)
                    }
                    className="w-8 h-full flex items-center justify-center text-slate-600 hover:text-navy-950 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[72px] tabular-nums">
                  <p className="text-base font-bold text-navy-950">
                    ${product.price * item.quantity}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${product.name}`}
                  onClick={() => removeFromCart(product.id, item.selectedVariant)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-4 p-6 rounded-2xl bg-white border border-slate-200 space-y-5 lg:sticky lg:top-28">
          <h2 className="text-lg font-bold text-navy-950">Order Summary</h2>

          {remainingForFreeShipping > 0 ? (
            <div className="p-3 rounded-xl bg-violet-50 border border-violet-200 text-xs text-violet-900">
              Add <strong>${remainingForFreeShipping}</strong> more for complimentary express delivery.
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
              Your order qualifies for free express delivery.
            </div>
          )}

          <dl className="space-y-3 text-sm border-b border-slate-200 pb-4 tabular-nums">
            <div className="flex justify-between text-slate-600">
              <dt>Original MRP</dt>
              <dd>${cartSummary.originalTotal}</dd>
            </div>
            <div className="flex justify-between text-emerald-700 font-medium">
              <dt>Smart Savings</dt>
              <dd>-${cartSummary.discountSaved}</dd>
            </div>
            <div className="flex justify-between text-slate-700">
              <dt>Subtotal</dt>
              <dd className="font-semibold">${cartSummary.subtotal}</dd>
            </div>
            <div className="flex justify-between text-slate-600">
              <dt>Delivery Charges</dt>
              <dd>{cartSummary.deliveryCharge === 0 ? 'Free' : `$${cartSummary.deliveryCharge}`}</dd>
            </div>
          </dl>

          <div className="flex items-baseline justify-between tabular-nums">
            <span className="text-base font-bold text-navy-950">Final Total</span>
            <span className="text-2xl font-bold text-navy-950">${cartSummary.finalTotal}</span>
          </div>

          <Link
            to="/checkout"
            className="w-full h-12 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-navy-900 rounded-xl hover:bg-violet-700 transition-colors"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/products"
            className="block text-center text-xs font-semibold text-slate-600 hover:text-navy-950"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
