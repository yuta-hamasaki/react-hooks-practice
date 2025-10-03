import {useReducer} from 'react';

export function ReducerNameList() {
  interface State {
    names: string[];
    name: string;
  }

  // actionの型を定義
  interface Action {
    type: "SET_NAME" | "ADD_NAME";
    payload: string;
  }

  // useReducerの第一引数にreducer関数を渡す
  // reducer関数は、stateとactionを引数に取り、新しいstateを返す関数
  // useReducerの第二引数に初期stateを渡す
  // stateの値が変わるとコンポーネントが再レンダリングされる
  // stateの値は不変であるべき
  // stateの値を直接変更しない
  // stateの値を変更するには、dispatch関数を使う
  // dispatch関数にactionを渡すと、reducer関数が呼び出され、新しいstateが返される
  // stateの値を変更するときは、新しい値を作成して返す
  // stateの値がオブジェクトや配列の場合は、スプレッド構文などを使って新しいオブジェクトや配列を作成する

//   ユーザーがイベントを発生させるとactionを作成する。
// actionをdispatch(送信)しReducerが受け取ったactionと現在のstateの状態を見て、store内のstateを更新している
  const [ state, dispatch ] = useReducer((state: State, action: Action)=>{
    switch(action.type){
      case "SET_NAME":
        return { ...state, name: action.payload }
      case "ADD_NAME":
        return {... state, names: [...state.names, state.name]}
    }
  }, 
  {
    names: [],
    name:""
  })
  return (
    <>
      <div>
        <div className="">
          <h2>Reducer</h2>

          <ul>
            {state.names.map((item, index)=>(
              <li key={index}>{item}</li>
            ))}
          </ul>
          <input type="text" 
          value= {state.name}
          onChange= {(e)=>dispatch({type: "SET_NAME", payload: e.target.value})}
          />
          <p>{state.name}</p>

          <button
          onClick={()=> dispatch({type: "ADD_NAME", payload: state.name})}
          >
            Add Name
          </button>

        </div>
      </div>
    </>
  )
}