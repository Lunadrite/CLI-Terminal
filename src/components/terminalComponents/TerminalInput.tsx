import { useState } from 'react'

type Props = {
  onSubmit: (command: string) => void;
};

export default function TerminalInput({onSubmit}: Props) {
    const [val, setVal] = useState("...");
    
const change = event => {
    const newvalue = event.target.value
    setVal(newvalue)
}
const clearText = event => {
    const newvalue = ''
    setVal(newvalue)
}



  return (
    <span className="pl-2 italic">
        <input
        className='focus:outline-none'
        onChange={change}
        onFocus={clearText}
        value = {val}
        onKeyDown={(e) => {
        if (e.key === "Enter"){
            onSubmit(val);
            clearText();
        }
        }}
        />
    </span>
  );
}