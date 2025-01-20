
const ListMap = ({object}) => {
  return (
    <>
      {
        object.map((item,index)=>
        <li key={index}>{item}</li>
        )
      }
    </>
  )
}

export default ListMap
