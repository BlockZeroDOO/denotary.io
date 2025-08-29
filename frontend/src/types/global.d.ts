// Global type declarations for the application

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test';
      REACT_APP_API_HOST?: string;
      REACT_APP_DATE_FORMAT?: string;
      REACT_APP_SYSTEM_ACCOUNT?: string;
      REACT_APP_VOTER_ACCOUNT?: string;
      REACT_APP_SYSTEM_TOKEN_ACCOUNT?: string;
      REACT_APP_SYSTEM_TOKEN_DECIMAL?: string;
      REACT_APP_SYSTEM_TOKEN_NAME?: string;
      REACT_APP_NODE_API_URI?: string;
      REACT_APP_MARKET_CHART?: string;
      REACT_APP_MARKET_CHART_MAIN?: string;
      HOST?: string;
      PORT?: string;
      BASE?: string;
      HMR_HOST?: string;
      HMR_CLIENT_PORT?: string;
    }
  }
}

// Ensure this file is treated as a module
export {};