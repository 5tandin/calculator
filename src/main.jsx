import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import style from './index.module.css';
import App from './App.jsx';
import { Normalize } from 'styled-normalize';

createRoot(document.getElementById('root')).render(
	<>
		<App className={style.app} />
		<Normalize />
	</>,
);
