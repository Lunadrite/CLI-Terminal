  import { files } from "./Files.ts"
  import { themes } from "./Themes.ts"

  
  export const commands ={
    
    help: () => { return Object.keys(commands).join(", ").toLowerCase() + ", clear"},

    aboutme: () => {return "Hi im Lydia, Currently 20! Trans and Living my life!"},

    skills: () => {return "C++ , HTML & CSS & JS , TailwindCSS , Premire Pro , After Effects , Figma"},

    contact: () => {return "Phone: 7548861983,  Email: Lunatattersall@gmail.com,  Discord: lydialovesu"},

    ls: () =>{return Object.keys(files).join(", ").toLowerCase()},

    Clear: () =>{return "INVALID"},
    
    themes: () => { return "To use themes please use theme then enter the theme you want! Here are the list of available themes: " +"* "+ Object.keys(themes).join(", *").toLowerCase()},
    
  };