import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products")
    return res.json()
  }
)

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle"
  },
  reducers: {
    updateProduct: (state, action) => {
      const index = state.items.findIndex(p => p.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => {
        state.status = "loading"
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload
        state.status = "success"
      })
      .addCase(fetchProducts.rejected, state => {
        state.status = "failed"
      })
  }
})

export const { updateProduct } = productSlice.actions
export default productSlice.reducer