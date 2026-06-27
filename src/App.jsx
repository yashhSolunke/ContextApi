import { createContext } from "react"

import C from "./ContextApii/C";

let FirstName=createContext();
let LastName=createContext();
function App() {

  return (
    <>
    <FirstName.Provider value="Yash">
      <LastName.Provider value="Solunke">
      <C/>
      </LastName.Provider>
    </FirstName.Provider>
      {/* <CompA data={data}/> */}
    </>
  )
}

export default App

export {FirstName};
export {LastName};