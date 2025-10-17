import React, { useEffect, useState } from 'react'
import { DataProvider } from './DataContext'
import DataDisplay from './DataDisplay'

export default function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    // fetch once on mount
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((json) => {
        console.log('Fetched data:', json)
        setData(json)
      })
      .catch((err) => console.error('Fetch error', err))
  }, [])

  return (
    React.createElement(DataProvider, { value: data },
      React.createElement('div', { style: { padding: 20 } },
        React.createElement('h1', null, 'Ecom Client'),
        React.createElement(DataDisplay)
      )
    )
  )
}
