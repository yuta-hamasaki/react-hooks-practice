import { useState } from "react"

export function Counter(){
  // stateの値を更新するための関数を提供する
  // stateの値が変わるとコンポーネントが再レンダリングされる
  // stateの初期値を引数に渡す
  // stateの値は不変であるべき
  // stateの値を直接変更しない
  // stateの値を変更するには、提供された関数を使う
  // stateの値を変更するときは、新しい値を作成して渡す
  // stateの値がオブジェクトや配列の場合は、スプレッド構文などを使って新しいオブジェクトや配列を作成する
    const [count, setCount] = useState(0)


      const addOne =()=>{
        setCount(count + 1)
      }
  return(
    <div>
    <button
        onClick={addOne}
        >
          Count = {count}
        </button>
    </div>
  )
}
