import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store.jsx';
import { SnackbarProvider } from 'notistack'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <BrowserRouter>
            <SnackbarProvider maxSnack={3} autoHideDuration={1500} >
                <App />
            </SnackbarProvider>
        </BrowserRouter>
    </Provider>
)
