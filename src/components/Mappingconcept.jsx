import React from "react";

function Mappingconcept(){

const data = [
  {name:"manoj", age:24},
  {name:"mani", age:22}
]

return(
  <div>
    {data.map((user,index)=>(
      <p key={index}>
        Name: {user.name} - Age: {user.age}
      </p>
    ))}
  </div>
)

}

export default Mappingconcept;