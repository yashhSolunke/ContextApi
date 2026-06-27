import { useContext } from "react";
import { useState } from "react";
import { FirstName, LastName } from "../App";

const C=()=>{
    return(
    <div>
   <FirstName.Consumer>
    {
        (value)=>{
            return(
                <>
                <h1>FirstName: {value}</h1>
            <LastName.Consumer>
                {
                    (value)=>{
                        return(
                            <>
                            
                            <h1>LastName:{value}</h1>
                            </>
                        )
                    }
                }
            </LastName.Consumer>
                </>
            )
        }
    }
   </FirstName.Consumer>
    </div>
 )   
}
export default C;