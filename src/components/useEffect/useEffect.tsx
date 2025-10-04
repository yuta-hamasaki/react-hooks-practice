import { useState, useEffect } from 'react'

export function UseEffectComponent() {
  const [name, setName] = useState<string[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('./data.json')
      const data = await res.json()
      setName(data)
    }
    fetchData()
  }, [])

  return (
    <div>
      {name}
    </div>
  )
}
