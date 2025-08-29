import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Provider } from 'react-redux';
import { App } from './App';
import { store } from './store';

// Generate page-specific meta tags
function generateMetaTags(url: string) {
  const baseTitle = 'GlobalForce Network';
  const baseDescription = 'The Global Force blockchain has a high speed of operations that allows you to implement complex and resource-demanding applications with minimal delays.';
  
  switch (url) {
    case '/terms':
      return {
        title: `Terms and Conditions - ${baseTitle}`,
        description: 'Terms and conditions for using GlobalForce Network services, blockchain wallet, and decentralized applications.',
        keywords: 'terms, conditions, agreement, blockchain, GlobalForce, digital wallet'
      };
    case '/policy':
      return {
        title: `Privacy Policy - ${baseTitle}`,
        description: 'Privacy policy for GlobalForce Network, detailing how we collect, use and protect your personal data.',
        keywords: 'privacy, policy, data protection, personal information, GDPR, GlobalForce'
      };
    case '/disclaimer':
      return {
        title: `Disclaimer - ${baseTitle}`,
        description: 'Legal disclaimer and limitation of liability for GlobalForce Network blockchain services.',
        keywords: 'disclaimer, liability, legal, limitation, blockchain, GlobalForce'
      };
    default:
      return {
        title: baseTitle,
        description: baseDescription,
        keywords: 'blockchain, cryptocurrency, DeFi, GlobalForce, digital wallet'
      };
  }
}

export function render(url: string, context: any = {}) {
  const html = renderToString(
    <StaticRouter location={url}>
      <Provider store={store}>
        <App />
      </Provider>
    </StaticRouter>
  );
  
  const metaTags = generateMetaTags(url);
  
  const head = `
    <title>${metaTags.title}</title>
    <meta name="description" content="${metaTags.description}" />
    <meta name="keywords" content="${metaTags.keywords}" />
    <meta property="og:title" content="${metaTags.title}" />
    <meta property="og:description" content="${metaTags.description}" />
    <meta name="twitter:title" content="${metaTags.title}" />
    <meta name="twitter:description" content="${metaTags.description}" />
  `;
  
  return { html, head, context };
}