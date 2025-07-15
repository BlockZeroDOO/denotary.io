import React, { useEffect, useRef } from 'react';
import { API_DEX_WSS_URL } from 'constants/urls';

export type WebSocketMessageHandler = (event: MessageEvent) => void;

export const useWebSocketHistoryListener = (
  onMessage: WebSocketMessageHandler,
  externalRef?: React.MutableRefObject<WebSocket | null>
): void => {
  const internalRef = useRef<WebSocket | null>(null);
  const socketRef = externalRef || internalRef;

  useEffect(() => {
    const socket = new WebSocket(API_DEX_WSS_URL);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log('[WS] History connection opened');
    };

    socket.onmessage = onMessage;

    socket.onerror = (err) => {
      console.error('[WS] History connection error:', err);
    };

    socket.onclose = (event) => {
      console.log('[WS] History connection closed:', event.code, event.reason);
    };

    return () => {
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.close(1000, 'Component unmounted');
      }
    };
  }, [onMessage]);
};
