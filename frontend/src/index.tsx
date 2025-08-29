import { BrowserRouter } from "react-router-dom";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { App } from "./App";
import { store } from "store";

async function initializeApp() {
    const container = document.getElementById('root') as HTMLElement;
    
    // Check if we have SSR content to hydrate
    const hasSSRContent = container.innerHTML.trim().length > 0;
    
    if (hasSSRContent) {
        // Hydrate SSR content
        try {
            ReactDOM.hydrateRoot(
                container,
                <BrowserRouter>
                    <Provider store={store}>
                        <App/>
                    </Provider>
                </BrowserRouter>
            );
        } catch (error) {
            console.warn('Hydration failed, falling back to client rendering:', error);
            // Fallback to client rendering if hydration fails
            container.innerHTML = '';
            const root = ReactDOM.createRoot(container);
            root.render(
                <BrowserRouter>
                    <Provider store={store}>
                        <App/>
                    </Provider>
                </BrowserRouter>
            );
        }
    } else {
        // Regular client-side rendering
        const root = ReactDOM.createRoot(container);
        root.render(
            <BrowserRouter>
                <Provider store={store}>
                    <App/>
                </Provider>
            </BrowserRouter>
        );
    }
}

initializeApp();