import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store'
import './index.css'
import App from './App.tsx'

/**
 * <Provider store={store}> wraps the entire React tree and makes the Redux
 * store available to every component via `useSelector` / `useDispatch`.
 * Without it, those hooks would throw an error.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
