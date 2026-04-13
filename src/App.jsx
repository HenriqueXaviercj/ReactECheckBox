import React from 'react'
import CheckboxGroup from './CheckboxGroup'

const coresArray = ['azul', 'roxo', 'laranja', 'verde', 'vermelho', 'cinza'];

const App = () => {
  return (
    <CheckboxGroup arr={coresArray}/>
  )
}

export default App