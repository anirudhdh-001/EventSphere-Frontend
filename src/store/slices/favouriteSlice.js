import { createSlice } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
  name: "favourites",
  initialState: {
    items: JSON.parse(localStorage.getItem("eventsphere-favourites")) || [],
  },
  reducers: {
    togglefavourites(state, action) {
      const event = action.payload;
      const existingEvent = state.items.find(
        (e) => (e.id || e._id) === (event.id || event._id),
      );
      if (existingEvent) {
        //remove
        state.items = state.items.filter(
          (e) => (e.id || e._id) !== (event.id || event._id),
        );
      } else {
        state.items.push(event);
      }

      localStorage.setItem(
        "eventsphere-favourites",
        JSON.stringify(state.items),
      );
    },
    removefavourites(state) {},
    clearfavourites(state) {
      state.items = [];
      localStorage.clear("eventsphere-favourites");
    },
  },
});

export const { togglefavourites, removefavourites, clearfavourites } =
  favouriteSlice.actions;

export default favouriteSlice.reducer;
