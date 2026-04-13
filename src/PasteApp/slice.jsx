import { createSlice} from "@reduxjs/toolkit";
const initialState = {
   dastes:localStorage.getItem("dastes")?JSON.parse(localStorage.getItem("dastes")):[]
}

export const slice = createSlice({
    name :"daste",
    initialState,

    reducers: {
        addToPaste :(state,addtion)=>{
            const paste = addtion.payload;
            console.log(paste);
            state.dastes.push(paste);
            localStorage.setItem("dastes", JSON.stringify(state.dastes));
             alert("paste is created successfully")
        },
        updateToPaste: (state,action)=>{
            const paste = action.payload;
            const index = state.dastes.findIndex((item)=> item._id === paste._id)

            if (index>=0) {
                state.dastes[index] = paste;
            }
        },

        resetTOPaste: (state,action)=>{
            state.dastes = [];
            localStorage.removeItem("dastes")
        },
        removeToPaste:(state,action)=>{
            const pasteId = action.payload;
            const index  =state.dastes.findIndex((item)=> item._id === pasteId);
            if (index >= 0 ){
                state.dastes.splice(index,1);
                localStorage.setItem("dastes",JSON.stringify(state.dastes));
            }
        }
    },
});

export const {addToPaste,updateToPaste,resetTOPaste,removeToPaste} = slice.actions;
export default slice.reducer;