/**
 * store.ts
 *
 * The Redux store is the single source of truth for your application's state.
 * `configureStore` from Redux Toolkit:
 *   - Combines all your slice reducers into one root reducer
 *   - Automatically adds useful middleware (e.g. redux-thunk for async actions,
 *     serializability checks in development)
 *   - Enables the Redux DevTools browser extension with zero configuration
 */

import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counterSlice'

export const store = configureStore({
  reducer: {
    /**
     * The key here ("counter") determines where this slice lives in the
     * overall state tree.  You'd access it as `state.counter.value`.
     */
    counter: counterReducer,
  },
})

/**
 * RootState – the TypeScript type for the entire Redux state tree.
 * Inferred automatically from the store so it always stays in sync
 * with your reducers.
 *
 * Use this type when calling `useSelector`:
 *   const value = useSelector((state: RootState) => state.counter.value)
 */
export type RootState = ReturnType<typeof store.getState>

/**
 * AppDispatch – the TypeScript type for the store's dispatch function.
 * Use this type with `useDispatch` so TypeScript understands thunk actions too:
 *   const dispatch = useDispatch<AppDispatch>()
 */
export type AppDispatch = typeof store.dispatch
