import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addItems: (state, action) => {
      const exisitingItmes=state.items.find((item)=>
        (item.id==action.payload.id)
      )
      if(exisitingItmes)
      {
        exisitingItmes.quantity+=1;
      }
      else
      {
        state.items.push({...action.payload,quantity:1});
      }
    },
    removeItems: (state,action) => {
      
      const sortedItems=state.items.find((item)=>(item.id===action.payload.id))
      if(sortedItems.quantity>1)
      {
        sortedItems.quantity-=1;
      }
      else
      {
        state.items=state.items.filter((item)=>item.id!==action.payload.id);
      }
   
    },
    clearAll: (state) => {
      state.items.length = 0;
    },
  },
});

export const { addItems, removeItems, clearAll } = cartSlice.actions;
export default cartSlice.reducer;
