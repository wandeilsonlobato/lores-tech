import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/inter';
import './styles/base.css';
import './styles/components.css';
import './styles/legal.css';

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();
