import CompC from "./CompC"


const CompB=({data})=>{
    console.log(data)
    return(
        <>
  <CompC data={data}/>
        </>
    )
}
export default CompB