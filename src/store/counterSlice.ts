/**
 * counterSlice.ts
 *
 * A "slice" bundles together:
 *   - The initial state for one piece of your Redux state tree
 *   - The reducer function that handles updates to that state
 *   - The action creators that trigger those updates
 *
 * Redux Toolkit's `createSlice` generates all three from a single object,
 * eliminating the boilerplate of writing action types and action creators by hand.
 */

import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// The shape of this slice's state
interface CounterState {
  value: number
  step: number
}

// The initial values Redux will use on first load
const initialState: CounterState = {
  value: 0,
  step: 1,
}

export const counterSlice = createSlice({
  name: 'counter', // used as the prefix for generated action types, e.g. "counter/increment"
  initialState,
  reducers: {
    /**
     * increment – adds `step` to the current value.
     *
     * Reducers in RTK use Immer under the hood, so you can write
     * "mutating" code (state.value += ...) and it produces a new
     * immutable state object automatically.
     */
    increment(state) {
      state.value += state.step
    },

    /**
     * decrement – subtracts `step` from the current value.
     */
    decrement(state) {
      state.value -= state.step
    },

    /**
     * reset – sets the counter back to zero.
     */
    reset(state) {
      state.value = 0
    },

    /**
     * setStep – lets the user change how much each click increments/decrements.
     *
     * `PayloadAction<number>` types the `action.payload` field so TypeScript
     * knows the payload is a number.
     */
    setStep(state, action: PayloadAction<number>) {
      state.step = action.payload
    },
  },
})

// Export the auto-generated action creators so components can dispatch them
export const { increment, decrement, reset, setStep } = counterSlice.actions

// Export the reducer so the store can register it
export default counterSlice.reducer
