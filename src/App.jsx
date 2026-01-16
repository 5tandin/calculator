import { useState } from 'react';
import style from './App.module.css';
import ButtonBlock from './components/ButtonBlock/ButtonBlock';

function App() {
	const [operand1, setOperand1] = useState('');
	const [operand2, setOperand2] = useState('');
	const [operator , setOperator] = useState('');
	const [textLabel, setTextLabel] = useState();


	const arrayNumbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

	const buttonClickAdd = (e) => {
		toggleStyleResult(e)
		if(!operator) {
			let newOperand1 = operand1 + e.target.innerText
			setOperand1(parseInt(newOperand1, 10))
		} else {
			let newOperand2 = operand2 + e.target.innerText
			setOperand2(parseInt(newOperand2, 10))
		}
	};

	const buttonClickOperator = (e) => {
		toggleStyleResult(e)
		setOperator(e.target.innerText)
	}
	const buttonClickReset = (e) => {
		setOperand1("");
		setOperator("")
		setOperand2("")
		toggleStyleResult(e)
	};

	const buttonClickResult = (e) => {
		setOperand1(eval(String(operand1 + operator + operand2)));
		setOperator("")
		setOperand2("")
		toggleStyleResult(e)
	};
	const toggleStyleResult = (e) => {
		let resultTextLabel = document.getElementById("111")
		e.target.innerText === "=" ? resultTextLabel.style.color = "#ff0000ff" : resultTextLabel.style.color = "#000"
	}
	const buttonClickDel =(e) => {
		toggleStyleResult(e)
		if(operand2) {
			let t = operand2
			t = t.toString().split('').slice(0, -1).join('')
			setOperand2(t)
		} else if (operator) {
			setOperator("")
		} else {
			let t = operand1
			t = t.toString().split('').slice(0, -1).join('')
			setOperand1(t)
		}
	}

	return (
		<>
			<div className={style.app}>
				<div className={style.labelBlock}>
					<label htmlFor="111"></label>
					<div className={style.labelInputBlock}>
						<textarea id="111" type="text" value={operand1 + operator + operand2}disabled className={style.labelTextArea} />
						<button onClick={(e) => {buttonClickDel(e)}} className={style.buttonDeleteText}>Del</button>
					</div>
				</div>
				<div className={style.panelBlock}>
					<div className={style.numberPanelBlock}>
						{arrayNumbers.map((num) => {
							return (
								<button
									id={num}
									onClick={(e) => {
										buttonClickAdd(e);
									}}
									className={style.buttonNumber}
								>
									{num}
								</button>
							);
						})}
					</div>
					<div className={style.signPanelBlock}>
						<button
							onClick={(e) => {
								buttonClickReset(e);
							}}
							className={style.buttonSign}
						>
							C
						</button>
						<button
							onClick={(e) => {
								buttonClickOperator(e);
							}}
							className={style.buttonSign}
						>
							+
						</button>
						<button
							onClick={(e) => {
								buttonClickOperator(e);
							}}
							className={style.buttonSign}
						>
							-
						</button>
						<button
							onClick={(e) => {
								buttonClickResult(e);
							}}
							className={style.buttonSign}
						>
							=
						</button>
					</div>
				</div>
			</div>
		</>
	);
}

export default App;
