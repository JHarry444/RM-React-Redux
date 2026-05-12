/**
 * hooks.ts
 *
 * Pre-typed versions of `useDispatch` and `useSelector`.
 *
 * Why bother?  Every time you call the plain `useDispatch` or `useSelector`
 * from 'react-redux' you'd need to add type annotations manually.
 * Creating typed wrappers here means you write the types once and import
 * these hooks everywhere instead.
 */

import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from './store'

/**
 * useAppDispatch – returns the store's dispatch function, fully typed.
 * Allows dispatching thunks without TypeScript errors.
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()

/**
 * useAppSelector – reads from the Redux state with full type safety.
 * `state` is automatically typed as `RootState`, so you get autocomplete
 * for every slice without extra annotations.
 */
export const useAppSelector = useSelector.withTypes<RootState>()
