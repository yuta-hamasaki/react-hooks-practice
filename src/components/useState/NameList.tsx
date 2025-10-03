import { useState } from "react"

export function NameList(){
  // 配列やオブジェクトなどの複雑なデータ構造を扱うときに便利
  // stateの値が変わるとコンポーネントが再レンダリングされる
  // stateの初期値を引数に渡す
  // stateの値は不変であるべき
  // stateの値を直接変更しない
  // stateの値を変更するには、提供された関数を使う
  // stateの値を変更するときは、新しい値を作成して渡す
  // stateの値がオブジェクトや配列の場合は、スプレッド構文などを使って新しいオブジェクトや配列を作成する
  const [list,setList]  = useState<string[]>(["Yuta", "Apple", "Banana"])
  const [name , setName] = useState<string>("")
  const onAddName =()=>{
    // 追加ボタンを押したときに、inputの値をlistに追加する
    // スプレッド構文を使って、listの中身を展開して、新しい配列を作成する
    setList([ ...list, name])
    // 追加した後にinputを空にする
    setName("")
  }

  return (
    <div>
      <h2>NAME LIST</h2>
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>


      <input type="text"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      />

      <button
      onClick={(onAddName)}
      >
        Add Name
      </button>
    </div>
  )

}