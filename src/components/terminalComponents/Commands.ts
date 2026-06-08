  import { files } from "./Files.ts"
  
  export const commands ={
    
    help: () => { return Object.keys(commands).join(", ").toLowerCase()},

    aboutme: () => {return "Hi im Lydia, Currently 20! Trans and Living my life!"},

    skills: () => {return "C++ , HTML & CSS & JS , TailwindCSS , Premire Pro , After Effects , Figma"},

    contact: () => {return "Phone: 7548861983,  Email: Lunatattersall@gmail.com,  Discord: lydialovesu"},

    ls: () =>{return Object.keys(files).join(", ").toLowerCase()},

    Clear: () =>{return "INVALID"},
    
  };