import './App.css'
import { Counter } from './components/useState/Counter'
import { NameList } from './components/useState/NameList'
import { FruitList } from './components/useState/FruitList'
import { ReducerNameList } from './components/reducer/ReducerNameList'
import { UserForm } from './components/reducer/userForm'
import { UseMemo } from './components/useMemoCallBack/useMemo'
import {UseEffectComponent} from './components/useEffect/useEffect'

function App() {
  return (
    <>
      <div>
        <h1>1.useState</h1>
        <Counter/>
        <NameList/>
        <FruitList/>
        <h1>2.useReducer</h1>
        <ReducerNameList/>
        <UserForm/>
        <h1>3.useMemo</h1>
        <UseMemo/>
        <h1>4. useEffect</h1>
        <UseEffectComponent/>
      </div>
    </>
  )
}

export default App





