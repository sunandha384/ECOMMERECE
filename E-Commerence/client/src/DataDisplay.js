import React, { useContext } from 'react'
import DataContext from './DataContext'

export default function DataDisplay() {
  const data = useContext(DataContext)

  if (!data || !data.length) return React.createElement('div', null, 'No data')

  return (
    React.createElement('ul', null,
      data.map((item) => React.createElement('li', { key: item.id }, item.name))
    )
  )
}
