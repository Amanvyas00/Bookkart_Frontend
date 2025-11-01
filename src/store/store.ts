import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query/react";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PURGE, PERSIST, REGISTER } from "redux-persist";
import userReducer from "./slice/userSlice";
import { api } from "./api";

//persis rfor configuration user
const userPersistConfig = {
  key: "user",
  storage,
  whitelist: ["user", "isEmailVerified", "isLoggedIn"],
};

//wrap reducer with persistReducer

const persistedUserReducer = persistReducer(userPersistConfig, userReducer);


export const store = configureStore({
    reducer:{
        [api.reducerPath]: api.reducer,
        user:persistedUserReducer
    },
    middleware:(getDefaultMiddleware)=>
    getDefaultMiddleware({
        serializableCheck:{
            ignoredActions:[FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
    }).concat(api.middleware),  
})

//setup the listeners for RTK query
setupListeners(store.dispatch);

//create a persistor
export const persistor = persistStore(store);