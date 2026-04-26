import { useState } from 'react'

import './App.css'

function App() {
  const [input,setInput] = useState('');
  const [result,setResult] = useState(null);
  const buttons = [
  "7","8","9","+",
  "4","5","6","-",
  "1","2","3","*",
  "C","0","=","/"
];

const calculate = (expression) => {
  let stack=[];
  let num=0;
  let sign='+';
  for(let i=0;i<expression.length;i++){
    const char=expression[i];
    if(!isNaN(char)){
      num=num*10+parseInt(char);
    }
    if(isNaN(char) || i===expression.length-1){
      if(sign==='+'){
        stack.push(num);
      } else if(sign==='-'){
        stack.push(-num);
      } else if(sign==='*'){
        stack.push(stack.pop()*num);
      } else if(sign==='/'){
        stack.push(Math.trunc(stack.pop()/num));
      }
      sign=char;
      num=0;
    }
  }
  return stack.reduce((a,b)=>a+b,0); 
}

  const handleClick = (button) => {
    if (button === "C") {
      setInput('');
      setResult(null);
    } else if (button === "=") {
      try {
        if(input.length===0){
          setResult("Error");
          return;
        }
        const result=calculate(input);
        setResult(result);
      } catch {
        setResult("Error");
      }
    } else {
      setInput((prev)=> prev + button);
    }
  };

  return (
    <>
    <div style={{textAlign:'center',marginTop:'20px'}}>
    <h1>React Calculator</h1>
    <input type="text" value={input} readOnly />
    {result !== null && <div>{result}</div>}
    <div className='calculator'>
      {buttons.map((button,index) => (
        <button key={index} onClick={() => handleClick(button)}>{button}</button>
      ))}
    </div>
    </div>
    </>
  )
}

export default App
