
const ListMap = ({object}) => {
  return (
    <>
      {
        object.map((item,index)=>
        <li data-aos='fade-up' key={index}>{item}</li>
        )
      }
    </>
  )
}

export default ListMap
