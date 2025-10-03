import './App.css'
import { Counter } from './components/useState/Counter'
import { NameList } from './components/useState/NameList'
import { FruitList } from './components/useState/FruitList'
import { ReducerNameList } from './components/reducer/ReducerNameList'
import { UserForm } from './components/reducer/userForm'
import { UseMemo } from './components/useMemoCallBack/useMemo'

function App() {
  return (
    <>
      <div>
        <h1>1.Use State</h1>
        <Counter/>
        <NameList/>
        <FruitList/>
        <h1>2.Use Reducer</h1>
        <ReducerNameList/>
        <UserForm/>
        <h1>3.Use Memo</h1>
        <UseMemo/>
      </div>
    </>
  )
}

export default App





