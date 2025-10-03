import { useReducer } from "react"

export const UserForm = () => {
  // 二つのstateをまとめて管理したいときにuseReducerを使う
  // stateの更新ロジックを一箇所にまとめられる
  // dispatch関数を使ってstateを更新する
  // stateの更新ロジックが複雑な場合に便利
  // stateの更新ロジックを分離できる
  // stateの更新ロジックをテストしやすくなる
  const [state, dispatch] = useReducer((state, action)=>({
    ...state,
    ...action
  }),
  {
    first: "",
    last: ""
  }

)

  return (
    <div>
      <h3>User Form</h3>
      <input type="text"
      value={state.first}
      onChange={(e)=>dispatch({first: e.target.value})}
      />
      <input type="text"
      value={state.last}
      onChange={(e)=>dispatch({last: e.target.value})}
      />
      <div>
        First:{state.first} Last:{state.last}
      </div>
    </div>
  )
}