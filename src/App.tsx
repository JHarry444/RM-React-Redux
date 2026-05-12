import './App.css'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { increment, decrement, reset, setStep } from './store/counterSlice'

/**
 * App.tsx – Counter component
 *
 * This component has NO local state for the counter value.
 * All data lives in the Redux store and flows in one direction:
 *
 *   User action → dispatch(actionCreator()) → reducer updates store → useAppSelector re-renders component
 *
 * This pattern makes state changes predictable and easy to debug,
 * especially as the app grows.
 */
function App() {
  /**
   * useAppSelector reads from the Redux store.
   * The component will automatically re-render whenever the selected
   * values change.
   */
  const value = useAppSelector((state) => state.counter.value)
  const step  = useAppSelector((state) => state.counter.step)

  /**
   * useAppDispatch returns the store's dispatch function.
   * Call dispatch(someAction()) to trigger a state change.
   */
  const dispatch = useAppDispatch()

  return (
    <div className="card">
      <h1>React Redux Counter</h1>

      {/* ── Current count ─────────────────────────────────────── */}
      <p className="counter-value">{value}</p>

      {/* ── Controls ──────────────────────────────────────────── */}
      {/*
        Each button dispatches an action creator imported from counterSlice.
        The slice's reducer intercepts the action and returns updated state.
      */}
      <div className="controls">
        <button onClick={() => dispatch(decrement())}>− Decrement</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
        <button onClick={() => dispatch(increment())}>+ Increment</button>
      </div>

      {/* ── Step size ─────────────────────────────────────────── */}
      {/*
        setStep carries a payload (the new step value).
        Redux Toolkit's PayloadAction<number> ensures TypeScript
        knows the payload type inside the reducer.
      */}
      <div className="step-control">
        <label htmlFor="step">Step size: <strong>{step}</strong></label>
        <input
          id="step"
          type="range"
          min={1}
          max={10}
          value={step}
          onChange={(e) => dispatch(setStep(Number(e.target.value)))}
        />
      </div>
    </div>
  )
}

export default App
