import { useState } from "react"

export function FruitList(){
  const [list, setList] = useState<string[]>(["Apple", "Orange"])
  const [fruit, setFruit] = useState<string>("")

  const onAddFruit =()=>{
    setList([...list, fruit])
    setFruit("")
  }

  return (
    <div>
      <h2>Fruit List</h2>

      <ul>
        {list.map((list, index) => (
          <li key={index}>{list}</li>
        ))}
      </ul>

      <input 
      type="text"
      value={fruit}
      onChange={(e)=>setFruit(e.target.value)}
      />

      <button
      onClick={()=>onAddFruit()}
      >
        Add Fruits
      </button>
    </div>
  )
}