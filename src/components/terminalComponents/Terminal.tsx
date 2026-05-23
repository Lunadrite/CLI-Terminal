import TerminalInput from "./TerminalInput";
import { useState } from "react";

export default function Terminal() {
  const [history, setHistory] = useState<string[]>([]);

  const commands ={
    help: "Commands are: help, aboutme, clear",
    aboutme: "Hi im luna",
    
  };
  


function userInput(input: string) {
  if(commands[input]){
    setHistory([
    ...history,
    `[Lunadrite@luna-LT]$ ${input}`,
    commands[input]
])}else{
  if(input == "clear")
  {
  setHistory([])
  }else{setHistory([...history,`[Lunadrite@luna-LT]$ ${input}`, "INVALID"])}
}

}


  return (
    <div className="border  border-[#303030] h-[50vh] w-[70vh] bg-[#101010] rounded-2xl">
    <div className="mx-4 my-4 font-poppins text-lg font-bold">
    [Lunadrite@luna-LT]$
    <TerminalInput onSubmit={userInput}/>
{   history.map((line, index) => (
    <p 
    key={index}
    className="text-[0.7em]"
    >{line}
    </p>
    ))}
    

    </div>
    </div>

  );
}