import { configureStore } from "@reduxjs/toolkit";

const dummyReducer = (state = {}, action: any) => state;

// Safe store creation function for SSR
function createAppStore() {
  try {
    return configureStore({
      reducer: {
        _: dummyReducer
      },
      middleware: (getDefaultMiddleware) => {
        // Ensure middleware is properly configured for SSR
        const middlewares = getDefaultMiddleware({
          thunk: true,
          serializableCheck: false,
        });
        
        // Validate middleware array for production SSR
        if (process.env.NODE_ENV === 'production') {
          return middlewares.filter(mw => typeof mw === 'function');
        }
        
        return middlewares;
      },
    });
  } catch (error) {
    console.error('Store creation failed:', error);
    // Fallback store configuration for SSR
    return configureStore({
      reducer: {
        _: dummyReducer
      },
      middleware: [], // Empty middleware as fallback
    });
  }
}

// Create store with error handling
export const store = createAppStore();

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
