import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

try {
  registerSW({immediate: true});
} catch {
  // Service worker registration is optional when blocked by browser privacy settings
}

createRoot(document.getElementById('root')!).render(<App />);
