import React from 'react';
import styles from './ButtonBlock.module.css';

function ButtonBlock({ text }) {
	return (
		<button className={styles.button}>
			<p className={styles.text}>{text}</p>
		</button>
	);
}

export default ButtonBlock;
