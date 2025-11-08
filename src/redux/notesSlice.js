import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";
import toast from "react-hot-toast";

const initialState = {
  notes: localStorage.getItem("notes")
    ? JSON.parse(localStorage.getItem("notes"))
    : [],
};

export const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addToNotes: (state, action) => {
      // Add a check -> notes already exist below

      const note = action.payload;
      state.notes.push(note);
      localStorage.setItem("notes", JSON.stringify(state.notes));
      toast.success("Note Created!", {
        id: "empty-note-toast",
      });
    },
    updateNotes: (state, action) => {
      const note = action.payload;
      const index = state.notes.findIndex((item) => item._id === note._id);

      if (index >= 0) {
        state.notes[index] = note;
        localStorage.setItem("notes", JSON.stringify(state.notes));

        toast.success("Note Updated!", {
          id: "empty-note-toast",
        });
      }
    },
    removeFromNotes: (state, action) => {
      const notesId = action.payload;
      // console.log(notesId);
      const index = state.notes.findIndex((item) => item._id === notesId);

      if (index >= 0) {
        state.notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(state.notes));
        toast.success("Note Deleted!", {
          id: "empty-note-toast",
        });
      }
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToNotes, updateNotes, resetAllNotes, removeFromNotes } =
  notesSlice.actions;

export default notesSlice.reducer;
