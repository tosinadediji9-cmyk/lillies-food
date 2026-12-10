
// import { useNavigate } from "react-router-dom";
// import { LogOut, LayoutDashboard } from "lucide-react";

// function Dashboard() {
//   const navigate = useNavigate();

//   const user = JSON.parse(
//     localStorage.getItem("liliesUser") || "null"
//   );

//   const handleLogout = () => {
//     localStorage.removeItem("isAuthenticated");
//     navigate("/login", { replace: true });
//   };

//   return (
//     <div className="min-h-screen bg-[#f8f6f2]">

//       {/* Navigation */}
//       <nav className="bg-[#003b36] text-white px-8 py-5 flex justify-between items-center">

//         <h1 className="text-2xl font-bold">
//           Lilies
//         </h1>

//         <button
//           onClick={handleLogout}
//           className="flex items-center gap-2 text-sm hover:text-orange-200 transition"
//         >
//           <LogOut size={18} />
//           Logout
//         </button>

//       </nav>

//       {/* Dashboard content */}
//       <main className="max-w-7xl mx-auto px-6 py-12">

//         <div className="flex items-center gap-3 mb-8">
//           <LayoutDashboard size={30} className="text-[#003b36]" />

//           <h2 className="text-3xl font-bold text-[#003b36]">
//             Dashboard
//           </h2>
//         </div>

//         <div className="bg-white rounded-xl shadow-sm p-8">

//           <h3 className="text-2xl font-semibold text-[#003b36] mb-3">
//             Welcome, {user?.firstName || "User"}!
//           </h3>

//           <p className="text-gray-500">
//             You have successfully logged into your Lilies account.
//           </p>

//           <div className="mt-8 bg-[#f8f6f2] rounded-lg p-6">
//             <p className="text-sm text-gray-500 mb-2">
//               Registered email address
//             </p>

//             <p className="font-semibold text-[#003b36]">
//               {user?.email}
//             </p>
//           </div>

//         </div>

//       </main>

//     </div>
//   );
// }

// export default Dashboard;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  UserCircle,
  CalendarDays,
  Bookmark,
  X,
  Plus,
  Minus,
  LogOut,
  ShoppingCart,
  CreditCard,
} from "lucide-react";


const products = [
  {
    id: 1,
    name: "Stir Fry Pasta",
    price: 1000,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=90",
    description: "The in-house pasta and chicken by chef Moose",
    time: "10–20 Mins",
    availability: 10,
  },
  {
    id: 2,
    name: "Stir Fry Pasta",
    price: 1000,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=90",
    description: "The in-house pasta and chicken by chef Moose",
    time: "10–20 Mins",
    availability: 10,
  },
  {
    id: 3,
    name: "Stir Fry Pasta",
    price: 1000,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=90",
    description: "The in-house pasta and chicken by chef Moose",
    time: "10–20 Mins",
    availability: 10,
  },
  {
    id: 4,
    name: "Stir Fry Pasta",
    price: 1000,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=90",
    description: "The in-house pasta and chicken by chef Moose",
    time: "10–20 Mins",
    availability: 10,
  },
  {
    id: 5,
    name: "Blueberry Toasts",
    price: 2000,
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1000&q=90",
    description: "Freshly prepared toast with delicious fruits.",
    time: "10–20 Mins",
    availability: 10,
  },
  {
    id: 6,
    name: "Fresh Vegetable Soup",
    price: 1500,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=90",
    description: "A delicious combination of fresh vegetables.",
    time: "10–20 Mins",
    availability: 10,
  },
];

const formatPrice = (price) =>
  `₦${price.toLocaleString("en-NG")}.00`;

function LiliesLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="64"
        height="72"
        viewBox="0 0 28 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 2C14 2 3 13 3 19C3 25 7.5 29 14 29C20.5 29 25 25 25 19C25 13 14 2 14 2Z"
          fill="#4ED6D0"
        />
        <path
          d="M14 2C14 2 10 10 10 17C10 22 13 26 18 27C13 29 7 26 5 21C2 15 9 6 14 2Z"
          fill="#D6D6D6"
        />
      </svg>

      <span className="text-4xl font-bold text-[#52716F]">
        Lilies
      </span>
    </div>
  );
}

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("liliesUser") || "null"
  );

  const [activePanel, setActivePanel] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(3);
  const [cart, setCart] = useState([]);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [paymentMessage, setPaymentMessage] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login", { replace: true });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    setQuantity(3);
    setActivePanel("product");
    setPaymentMessage("");
  };

  const addToCart = (product, amount = 1) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [
        ...previousCart,
        { ...product, quantity: amount },
      ];
    });

    setActivePanel(null);
  };

  const removeFromCart = (productId) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handlePayment = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setPaymentMessage("Your cart is empty.");
      return;
    }

    setPaymentMessage(
      "Payment form submitted. Connect a payment provider to complete a real transaction."
    );
  };

  const openCheckout = () => {
    setPaymentMessage("");
    setActivePanel("checkout");
  };

  const handleNavigation = (item) => {
    setActiveNav(item);

    if (item === "Your Cart") {
      openCheckout();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#52716F]">

      {/* MAIN DASHBOARD */}
      
      <div className="min-h-screen bg-white flex">

        {/* SIDEBAR */}
        <aside className="w-[320px] shrink-0 bg-[#FAFAFA] px-[26px] py-12 hidden md:flex flex-col">

          <LiliesLogo />

          <div className="mt-28 space-y-3">

            {[
              { name: "Dashboard", icon: Home },
              { name: "Your Profile", icon: UserCircle },
              { name: "Orders", icon: CalendarDays, count: 6 },
              { name: "Your Cart", icon: Bookmark, count: cartCount },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => handleNavigation(item.name)}
                  className={`w-full h-[50px] px-4 rounded-xl flex items-center justify-between transition ${
                    activeNav === item.name
                      ? "bg-[#EEEEEE] text-black"
                      : "text-[#777777] hover:bg-[#F0F0F0]"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <Icon size={21} />
                    <span className="text-[15px]">
                      {item.name}
                    </span>
                  </span>

                  {item.count !== undefined && (
                    <span className={`px-2 py-1 rounded-md text-sm ${
                      item.name === "Orders"
                        ? "bg-[#49D69B]"
                        : "bg-[#F3C08F]"
                    } text-black`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}

          </div>

          <button
            onClick={handleLogout}
            className="mt-auto flex items-center gap-4 px-4 py-4 text-gray-500 hover:text-red-500"
          >
            <LogOut size={20} />
            Logout
          </button>

        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 px-8 lg:px-[60px] py-12">

          {/* HEADER */}
          <header className="flex justify-between items-center mb-[60px]">

            <div>
              <h1 className="text-[23px] font-bold text-[#003B36]">
                Good morning, {user?.firstName || "Guest"}!
              </h1>

              <p className="text-sm text-[#777777] mt-3">
                What delicious meal are you craving today?
              </p>
            </div>

            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=90"
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover"
            />

          </header>

          {/* PRODUCT GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 xl:gap-x-[clamp(40px,7vw,116px)] gap-y-16">

            {products.map((product) => (
              <div
                key={product.id}
                className="w-full min-w-0 min-h-[309px] border border-[#EEEEEE] rounded-lg px-6 py-7 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300"
              >

                {/* FOOD IMAGE */}
                <button
                  onClick={() => openProduct(product)}
                  className="w-[90px] h-[90px] rounded-full overflow-hidden mb-5 shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>

                {/* FOOD NAME */}
                <h3 className="text-[16px] font-bold text-[#003B36]">
                  {product.name}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-[12px] leading-[22px] text-[#666666] mt-2 max-w-[180px]">
                  The in-house pasta and chicken by chef Moose
                </p>

                {/* PRICE AND CART */}
                <div className="mt-auto pt-7 w-full flex items-center justify-between gap-2">

                  <span className="text-[13px] font-bold text-[#003B36] whitespace-nowrap">
                    ₦{product.price.toLocaleString("en-NG")}.00
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="text-[#00C978] text-[13px] font-medium whitespace-nowrap hover:text-[#008F55]"
                  >
                    Add to cart
                  </button>

                </div>

              </div>
            ))}

          </div>

        </main>
      </div>


      {/* OVERLAY */}
      {activePanel && (
        <div
          className="fixed inset-0 bg-black/10 z-40"
          onClick={() => setActivePanel(null)}
        />
      )}

      {/* RIGHT SIDE PANEL */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[500px] lg:w-[39%] max-w-[560px] bg-white shadow-xl overflow-y-auto transition-transform duration-300 ${
          activePanel
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        {/* CLOSE BUTTON */}
        <button
          onClick={() => setActivePanel(null)}
          className="absolute top-5 right-5 text-gray-400 hover:text-[#003B36] z-10"
          aria-label="Close panel"
        >
          <X size={23} />
        </button>

        {/* PRODUCT DETAILS */}
        {activePanel === "product" && selectedProduct && (

          <div className="px-8 sm:px-12 pt-24 pb-12 flex flex-col items-center">

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-[230px] h-[230px] rounded-full object-cover"
            />

            <h2 className="text-center text-lg font-bold text-[#003B36] mt-9">
              {selectedProduct.name}
            </h2>

            <p className="text-center text-sm text-[#555555] leading-7 mt-6">
              {selectedProduct.description}
            </p>

            {/* Product information */}
            <div className="w-full flex justify-between gap-3 mt-16 text-center text-sm sm:text-base font-bold text-[#003B36]">

              <span>
                NGN {selectedProduct.price.toFixed(2)}
              </span>

              <span>
                {selectedProduct.time}
              </span>

              <span>
                {selectedProduct.availability} Pcs Avail
              </span>

            </div>

            {/* Quantity and add to cart */}
            <div className="w-full flex items-center justify-between gap-3 mt-14">

              <div className="flex items-center gap-4">

                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="w-12 h-12 bg-[#F3C08F] text-[#003B36] text-2xl font-bold hover:bg-[#E8AD73]"
                  aria-label="Decrease quantity"
                >
                  <Minus size={20} className="mx-auto" />
                </button>

                <span className="text-2xl font-bold text-[#003B36]">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(selectedProduct.availability, q + 1)
                    )
                  }
                  disabled={quantity >= selectedProduct.availability}
                  className="w-12 h-12 bg-[#F3C08F] text-[#003B36] text-2xl font-bold hover:bg-[#E8AD73] disabled:opacity-40"
                  aria-label="Increase quantity"
                >
                  <Plus size={20} className="mx-auto" />
                </button>

              </div>

              <button
                onClick={() =>
                  addToCart(selectedProduct, quantity)
                }
                className="bg-[#003B36] text-white px-7 py-4 text-sm font-semibold hover:bg-[#00534B] transition"
              >
                Add to cart
              </button>

            </div>

          </div>
        )}

        {/* CHECKOUT */}
        {activePanel === "checkout" && (

          <div className="px-8 sm:px-9 pt-24 pb-12">

            <h2 className="text-lg font-bold text-[#003B36] mb-9">
              Checkout
            </h2>

            {/* Cart summary */}

{/* CART PANEL */}
{activePanel === "cart" && (
  <div className="px-8 md:px-12 pt-16 pb-12">

    <h2 className="text-lg font-bold text-[#003B36] mb-8">
      Your Cart
    </h2>

    {cart.length > 0 ? (
      <>
        {/* CART TABLE HEADER */}
        <div className="grid grid-cols-[minmax(150px,2fr)_0.4fr_0.8fr_0.9fr] gap-3 px-2 pb-5 text-xs md:text-sm text-[#444444]">
          <span>Item</span>
          <span className="text-center">Qty</span>
          <span className="text-center">Unit Price</span>
          <span className="text-center">Sub-total</span>
        </div>

        {/* CART ITEMS */}
        <div className="space-y-12">

          {cart.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[minmax(150px,2fr)_0.4fr_0.8fr_0.9fr] gap-3 items-center"
            >

              {/* ITEM */}
              <div className="flex items-center gap-3 min-w-0">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full object-cover shrink-0"
                />

                <div className="min-w-0">
                  <h3 className="text-sm md:text-base font-bold text-[#003B36]">
                    {item.name}
                  </h3>

                  <button
                    onClick={() =>
                      setCart((previous) =>
                        previous.filter(
                          (product) => product.id !== item.id
                        )
                      )
                    }
                    className="text-red-600 text-xs mt-1 hover:underline"
                  >
                    Remove
                  </button>
                </div>

              </div>

              {/* QUANTITY */}
              <span className="text-center text-sm md:text-base font-bold text-[#003B36]">
                {item.quantity}
              </span>

              {/* UNIT PRICE */}
              <span className="text-center text-xs md:text-base font-bold text-[#003B36] whitespace-nowrap">
                {formatPrice(item.price)}
              </span>

              {/* SUBTOTAL */}
              <span className="text-center text-xs md:text-base font-bold text-[#003B36] whitespace-nowrap">
                {formatPrice(item.price * item.quantity)}
              </span>

            </div>
          ))}

        </div>

        {/* CART TOTAL */}
        <div className="flex justify-end items-center gap-5 mt-20 mb-10">

          <span className="text-base font-semibold text-[#555555]">
            Total:
          </span>

          <span className="text-xl font-bold text-[#003B36]">
            {formatPrice(cartTotal)}
          </span>

        </div>

        {/* CHECKOUT BUTTON */}
        <div className="flex justify-center">

          <button
            onClick={openPayment}
            className="w-full md:w-[75%] h-[60px] bg-[#003B36] text-[#F3C08F] font-bold text-sm hover:bg-[#00534B] transition"
          >
            Checkout
          </button>

        </div>
      </>
    ) : (
      <div className="text-center py-20">

        <ShoppingCart
          size={55}
          className="mx-auto text-gray-300 mb-5"
        />

        <h3 className="text-lg font-bold text-[#003B36]">
          Your cart is empty
        </h3>

        <p className="text-sm text-gray-400 mt-3">
          Add some delicious meals to get started.
        </p>

        <button
          onClick={() => setActivePanel(null)}
          className="mt-7 bg-[#003B36] text-white px-8 py-3 text-sm"
        >
          Browse meals
        </button>

      </div>
    )}

  </div>
)}


            {cart.length === 0 && (
              <p className="text-sm text-gray-400 mb-8">
                Your cart is empty. Add some delicious meals first.
              </p>
            )}

            {/* Payment form */}

{/* PAYMENT PANEL */}
{activePanel === "payment" && (
  <div className="px-8 md:px-10 pt-20 pb-12">

    <h2 className="text-lg font-bold text-[#003B36] mb-10">
      Checkout
    </h2>

    <div className="mb-8 p-5 bg-[#FAFAFA] rounded-md">
      <div className="flex justify-between text-sm text-[#555555]">
        <span>Order total</span>
        <span className="font-bold text-[#003B36]">
          {formatPrice(cartTotal)}
        </span>
      </div>
    </div>

    <form onSubmit={handlePayment} className="space-y-8">

      <input
        type="text"
        placeholder="Card Number"
        autoComplete="cc-number"
        inputMode="numeric"
        maxLength={19}
        required
        className="w-full h-[73px] border border-orange-100 rounded-md px-8 text-sm outline-none focus:border-[#003B36]"
      />

      <input
        type="text"
        placeholder="Exp Date (MM/YY)"
        autoComplete="cc-exp"
        maxLength={5}
        required
        className="w-full h-[73px] border border-orange-100 rounded-md px-8 text-sm outline-none focus:border-[#003B36]"
      />

      <input
        type="password"
        placeholder="CVV/CVV2"
        autoComplete="cc-csc"
        inputMode="numeric"
        maxLength={4}
        required
        className="w-full h-[73px] border border-orange-100 rounded-md px-8 text-sm outline-none focus:border-[#003B36]"
      />

      {paymentMessage && (
        <p className="text-sm text-[#003B36]">
          {paymentMessage}
        </p>
      )}

      <button
        type="submit"
        className="w-full h-[60px] bg-[#003B36] text-[#F3C08F] font-bold hover:bg-[#00534B] transition"
      >
        Make Payment
      </button>

      <button
        type="button"
        onClick={() => setActivePanel("cart")}
        className="w-full text-sm text-[#52716F] hover:underline"
      >
        Back to Your Cart
      </button>

    </form>
  </div>
)}


          </div>
        )}

      </aside>

    </div>
  );
}

export default Dashboard;