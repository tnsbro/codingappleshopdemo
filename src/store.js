import { configureStore, createSlice } from '@reduxjs/toolkit'


let shoes = createSlice({
  name : 'shoes',
  initialState : [
  
    {
      id : 0,
      title : "White and Black",
      content : "Born in France",
      price : 120000
    },

    {
      id : 1,
      title : "Red Knit",
      content : "Born in Seoul",
      price : 110000
    },
      
    {
      id : 2,
      title : "Grey Yordan",
      content : "Born in the States",
      price : 130000
    },

  ],
  reducers : {
    addShoes(state, action) {
      let copy = [...state, ...action.payload];
      console.log(copy);
      return copy;
    }
  }
})



let user = createSlice({
    name : 'user',
    initialState : {name : 'kim', age : 20} ,
    reducers : {
        changeName(state) {
            state.name = 'park'
        },
        changeAge(state, action) {
          state.age += action.payload
        }
    }
})

let stock = createSlice({
    name : 'stock',
    initialState : [
        {id : 0, name : 'White and Black', count : 2},
        {id : 2, name : 'Grey Yordan', count : 1}
      ],
    reducers : {
      changeCount(state, action) {
        let index = state.findIndex(element => element.id === action.payload);
        state[index].count += 1;
      },
      updateCart(state, data) {
        let datas = data.payload;
        let index = state.findIndex(element => element.id === datas[0]);
        if (index === -1) {
          let copy = [...state, {id : datas[0], name : String(datas[1]), count : 1}];
          return copy;
        } else {
          state[index].count += 1;
        }
        
      },
      delItem(state, action) {
         let index = state.findIndex(element => element.id === action.payload);
         let copy = [...state];
         copy.splice(index,1);
         return copy;
      }
    }
})



export default configureStore({
  reducer: {
    user : user.reducer,
    stock : stock.reducer,
    shoes : shoes.reducer
  }
}) 

export let { changeName, changeAge } = user.actions
export let { changeCount, updateCart, delItem } = stock.actions
export let { addShoes } = shoes.actions