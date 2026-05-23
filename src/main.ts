import { ShoppingCartApp } from './app';
import './styles.css';

const rootElement = document.querySelector<HTMLElement>('#app');

if (rootElement === null) {
  throw new Error('Root element with id "app" was not found.');
}

const app = new ShoppingCartApp(rootElement);
app.init();