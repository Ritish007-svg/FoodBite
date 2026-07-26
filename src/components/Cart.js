import { useSelector,useDispatch} from "react-redux";
import { removeItems,clearAll} from "../utils/cartSlice";
import { getNumericPrice } from "../utils/getNumericPrice";
import Checkout from "../utils/Checkout";
const Cart=(()=>
{
  const itemList=useSelector((store)=>store.cart.items)
  const dispatchAction=useDispatch();
  const removefnc=(id)=>
  {
    dispatchAction(removeItems({id}));

  }
  const deleteall=()=>
  {
    dispatchAction(clearAll());
  }
  return(
    <>

       <div className="min-h-50 bg-linear-to-b from-black via-[#2b1400] to-black text-white px-6 py-8 rounded-2xl mt-8  border-amber-300 border-3">

        <div className="max-w-3xl mx-auto flex flex-col items-center mb-6">
          <h1 className="text-4xl font-bold text-yellow-400">Your orders:-</h1>
          {itemList.length>0?
          (<button onClick={deleteall} className="bg-transparent border border-yellow-400 text-yellow-400 px-4 py-2 rounded-lg font-medium cursor-pointer hover:bg-yellow-400 hover:text-black transition"
>Clear All</button>):<p className="text-2xl font-bold">No items In your cart!!</p>}
        </div>

        {/* CHANGED: removed the grid wrapper, replaced with a simple
            centered column so each item can be a full-width row instead
            of a grid card */}
        <div className="max-w-3xl mx-auto divide-y divide-yellow-400/20">

        {itemList.map((item, index) => (
          <div
            key={index}
            // CHANGED FROM: flex-col card styling with border/shadow per item
            // CHANGED TO: a horizontal row - image left, name stretches,
            // price/quantity/remove aligned to the right, divider handled
            // by the wrapper's divide-y above instead of a border per card
            className="flex items-center gap-6 py-5"
          >

            <img
              className="rounded-full w-32 h-32 object-cover border border-yellow-400/50 flex-m ,9shrink-0"
              src={item.image}
              alt={item.name}
            />

            {/* CHANGED: name now takes up remaining space on the left side */}
            <h3 className="flex-1 text-white text-2xl font-bold">{item.name}</h3>

            {/* CHANGED: quantity moved next to name, smaller text, no longer stacked */}
            <p className="text-yellow-400 font-semibold text-xl w-28 text-center">
              Qty: {item.quantity}
            </p>

            {/* CHANGED: price aligned right, fixed width so all prices line up */}
            <p className="text-yellow-400 font-semibold text-xl w-28 text-right">
              ₹{getNumericPrice(item.price)*item.quantity}
            </p>

            <button className="cursor-pointer w-24 h-9 flex items-center justify-center bg-yellow-400 text-black rounded-lg hover:bg-yellow-300 transition font-bold" onClick={()=>removefnc(item.id)}>
              Remove
            </button>

          </div>
          
          
        ))}
        </div>
        {itemList.length > 0 &&(
          <div className="max-w-3xl mx-auto">
           <Checkout />
           </div>
)}
      </div>
    </>
  )
})

export default Cart;