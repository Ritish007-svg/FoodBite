// import { useSelector } from "react-redux";
// import { getNumericPrice } from "./getNumericPrice";
// import { useState } from "react";
// const Checkout=(()=>
// {
//   const itemlist=useSelector((store)=>store.cart.items);
//   const [discountEnabled,setDiscountEnabled]=useState(false);

//   const fifadiscount=((total)=>
//   {
//     return getNumericPrice(total)*0.1;
//   })

// const total=itemlist.reduce((accn,item)=>
// {
// return accn+getNumericPrice(item.price)*item.quantity;
// },0);

// const gst=total*5/100;
// const shipping = getNumericPrice(20);
// const discount=discountEnabled?fifadiscount(total):0;
// const finalAmount=total+gst+shipping-discount;


//   return(
//     <>
//   <div className="bg-amber-200 h-64 w-80 text-amber-950 font-bold p-3 rounded-2xl">
//      <p>Total: {total}</p>
//       <p>GST (5%): {gst}</p>
//       <p>Shipping: ₹{shipping}</p>
//       <div className="flex justify-between gap-3">
//         <p>Enable Match Hour Discount (10%):
//           <button onClick={() => setDiscountEnabled(true)}>
//             Click
//           </button>
//         </p>
//       </div>
//       <p>Final Amount: {finalAmount}</p>
//   </div>
//     </>
//   )
// })

// export default Checkout;

import { useSelector } from "react-redux";
import { getNumericPrice } from "./getNumericPrice";
import { useState } from "react";
import { clearAll} from "./cartSlice";
import { useDispatch } from "react-redux";


const Checkout = (() => {
  const itemlist = useSelector((store) => store.cart.items);
  const [discountEnabled, setDiscountEnabled] = useState(false);
  const [checkoutEnabled,setcheckoutEnabled]=useState(false);

  const dispatch=useDispatch();
  const fifadiscount = ((total) => {
    return getNumericPrice(total) * 0.1;
  });

  const total = itemlist.reduce((accn, item) => {
    return accn + getNumericPrice(item.price) * item.quantity;
  }, 0);

  const gst = total * 5 / 100;
  const shipping = getNumericPrice(20);
  const discount = discountEnabled ? fifadiscount(total) : 0;
  const finalAmount = total + gst + shipping - discount;

  const handleCheckout = () => {
    // hook up your order-placement logic here
   setcheckoutEnabled(true);
  };

  return (
    <div className="w-full bg-linear-to-b from-black via-[#1a0f00] to-black rounded-2xl p-8 shadow-xl border border-amber-500/20 mt-2">
      <div className="space-y-3 text-amber-100/90 font-medium text-lg">
        <div className="flex justify-between text-xl">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
        <div className="flex justify-between text-xl">
          <span>GST (5%)</span>
          <span>₹{gst}</span>
        </div>
        <div className="flex justify-between text-xl">
          <span>Shipping</span>
          <span>₹{shipping}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-amber-500/20 text-xl">
          <span>Match Hour Discount (10%)</span>
          <button
            onClick={() => setDiscountEnabled(!discountEnabled)}
            className={` font-semibold px-4 py-1.5 rounded-full text-l transition-colors cursor-pointer ${
              discountEnabled
                ? "bg-amber-400 text-black"
                : "bg-transparent border border-amber-400 text-amber-400"
            }`}
          >
            {discountEnabled ? "Applied" : "Apply"}
          </button>
        </div>

        {discountEnabled && (
          <div className="flex text-xl justify-between text-amber-400">
            <span>Discount</span>
            <span>-₹{discount}</span>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center mt-5 pt-4 border-t border-amber-500/30">
        <span className="text-amber-300 font-semibold  text-2xl">Final Amount</span>
        <span className="text-2xl font-bold text-amber-300 ">₹{finalAmount}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full mt-6 cursor-pointer bg-amber-400 hover:bg-amber-300 text-black text-lg font-bold py-3 rounded-xl transition-colors"
      >
        Checkout
      </button>
     {checkoutEnabled&&(
              <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-100">
          <div className="bg-neutral-900 border border-amber-400/40 rounded-2xl p-8 text-center max-w-2xl mx-4">
            <h2 className="text-3xl font-bold text-amber-300 mb-2">
              Order Placed!
            </h2>
            <p className="text-amber-100/80 mb-6 text-2xl">
              Your order has been placed successfully. 🎉
            </p>
            <button
              onClick={() => {setcheckoutEnabled(false)
                dispatch(clearAll());
              }
              }
              className="bg-amber-400 text-black font-bold text-2xl px-6 py-2 rounded-lg hover:bg-amber-300 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

export default Checkout;