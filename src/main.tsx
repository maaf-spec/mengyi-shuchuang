import ReactDOM from 'react-dom/client';
import { RuntimeErrorBoundary } from './components/RuntimeErrorBoundary';
import { App } from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <RuntimeErrorBoundary>
    <App />
  </RuntimeErrorBoundary>
);
