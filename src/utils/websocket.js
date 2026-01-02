import io from 'socket.io-client';

let socket = null;

/**
 * Connect to WebSocket server
 * @returns {Socket} Socket.io instance
 */
export const connectWebSocket = () => {
  if (socket) return socket;

  const BACKEND_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
  
  console.log('Connecting to WebSocket:', BACKEND_URL);
  
  socket = io(BACKEND_URL, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionAttempts: 5
  });

  socket.on('connect', () => {
    console.log('✅ WebSocket connected');
  });

  socket.on('disconnect', () => {
    console.log('❌ WebSocket disconnected');
  });

  socket.on('connect_error', (error) => {
    console.error('WebSocket connection error:', error);
  });

  return socket;
};

/**
 * Disconnect from WebSocket server
 */
export const disconnectWebSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
    console.log('WebSocket disconnected');
  }
};

/**
 * Get current socket instance
 * @returns {Socket|null}
 */
export const getSocket = () => socket;
