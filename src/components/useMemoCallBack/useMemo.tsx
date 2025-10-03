import { useState, useMemo, useCallback} from 'react'
import { SortedList } from './SortedList'

export function UseMemo(){
  // 計算コストの高い関数の結果をメモ化するために使う
  // 第二引数の配列の中身が変わったときだけ、第一引数の関数を再実行する
  // 不必要な再レンダリングを防ぐために使う
  // パフォーマンスの最適化に役立つ
  const [numbers] = useState<number[]>([1,2,3,4,5])
  // reduceは配列の各要素に対して、累積的な処理を行い、単一の値を生成するためのメソッド
  // 第一引数にコールバック関数を取り、第二引数に初期値を取る
  // コールバック関数は、累積値(acc)と現在の要素(num)を引数に取り、累積値を返す
  //ここでは、配列の要素をすべて足し合わせて、合計値を計算している
  const total = useMemo(
    () => numbers.reduce((acc,num)=> acc + num, 0), [numbers]
  )

  const [names] = useState<string[]>(["Yuta", "John", "Alice", "Bob"])

  const [count1, setCount1] = useState<number>(0)
  const [count2, setCount2] = useState<number>(0)

  const countTotal = count1 + count2

  // const sortFunc = (a:string, b:string) => a.localeCompare(b)
  const sortFunc = useCallback((a:string, b:string) => a.localeCompare(b), [])

  return (
    <>
      <div>
        <h2>Use Memo</h2>
        <p>Total: {total}</p>

        <p>Names: {names.join(", ")}</p>
        <SortedList names={names} sortFunc={sortFunc}/>

        <h2>Count</h2>
        <button
        onClick = {()=> setCount1(count1 + 1)}
        >
          Count1: {count1}
        </button>
        <button
        onClick = {()=> setCount2(count2 + 1)}
        >
          Count2: {count2}
        </button>

        <p>Count Total: {countTotal}</p>
      </div>
    </>
  )
}
