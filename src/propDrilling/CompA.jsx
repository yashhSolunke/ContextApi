import { useState } from "react";
import CompB from "./CompB";
const CompA=({data})=>{
    return(
        <>
       <CompB data={data}/>
        </>
    )
}
export default CompA;