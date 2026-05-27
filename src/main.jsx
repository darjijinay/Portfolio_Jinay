import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// React Error Boundary to catch primary rendering crashes and prevent secondary removeChild loops
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught a primary crash: ", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ position: 'fixed', inset: 0, background: '#09090b', color: '#ef4444', padding: '2rem', fontFamily: 'monospace', zIndex: 999999, overflow: 'auto', border: '2px solid #ef4444', textAlign: 'left' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#f87171' }}>⚠️ React Render Exception Detected</h1>
          <p style={{ fontWeight: 'bold', margin: '0.5rem 0' }}>Message: {this.state.error ? this.state.error.message : 'Unknown Lifecycle Error'}</p>
          <pre style={{ background: '#18181b', padding: '1rem', borderRadius: '8px', color: '#a1a1aa', marginTop: '1rem', whiteSpace: 'pre-wrap', border: '1px solid #27272a;' }}>
            {this.state.error && this.state.error.stack ? this.state.error.stack : 'No stack trace available'}
          </pre>
          <button 
            onClick={() => window.location.reload()} 
            style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#27272a', color: '#fff', border: '1px solid #3f3f46', borderRadius: '6px', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 'bold' }}
          >
            RETRY PIPELINE ⚡
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Global Error Catching Overlay for high-fidelity visual diagnostics
window.addEventListener('error', (event) => {
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="position: fixed; inset: 0; background: #09090b; color: #ef4444; padding: 2rem; font-family: monospace; z-index: 999999; overflow: auto; border: 2px solid #ef4444; text-align: left;">
        <h1 style="font-size: 1.5rem; margin-bottom: 1rem; color: #f87171;">⚠️ Runtime Exception Detected</h1>
        <p style="font-weight: bold; margin-bottom: 0.5rem;">Message: ${event.message}</p>
        <p style="margin-bottom: 0.5rem;">File: ${event.filename}</p>
        <p style="margin-bottom: 0.5rem;">Line: ${event.lineno}:${event.colno}</p>
        <pre style="background: #18181b; padding: 1rem; border-radius: 8px; color: #a1a1aa; margin-top: 1rem; white-space: pre-wrap; border: 1px solid #27272a;">${event.error ? event.error.stack : 'No stack trace available'}</pre>
      </div>
    `;
  }
});

window.addEventListener('unhandledrejection', (event) => {
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="position: fixed; inset: 0; background: #09090b; color: #ef4444; padding: 2rem; font-family: monospace; z-index: 999999; overflow: auto; border: 2px solid #ef4444; text-align: left;">
        <h1 style="font-size: 1.5rem; margin-bottom: 1rem; color: #f87171;">⚠️ Unhandled Promise Rejection</h1>
        <p style="font-weight: bold; margin-bottom: 0.5rem;">Reason: ${event.reason}</p>
        <pre style="background: #18181b; padding: 1rem; border-radius: 8px; color: #a1a1aa; margin-top: 1rem; white-space: pre-wrap; border: 1px solid #27272a;">${event.reason && event.reason.stack ? event.reason.stack : 'No stack trace available'}</pre>
      </div>
    `;
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
