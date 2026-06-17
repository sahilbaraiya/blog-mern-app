import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    theme:"light",
}

const themeSlice = createSlice({
    name:'theme',
    initialState,
    reducers:{
        togglleTheme:(state)=>{
            state.theme = state.theme === 'light' ? 'dark' : 'light'
        },
    }

});


export const {togglleTheme} = themeSlice.actions;
export default themeSlice.reducer