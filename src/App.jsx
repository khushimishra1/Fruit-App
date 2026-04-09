import './App.css'
import { useState, useMemo } from 'react'

function App() {

  const [searchTerm, setSearchTerm] = useState('')

  const items = [
    'Apple',
    'Banana',
    'Cherry',
    'Date',
    'Elderberry',
    'Fig',
    'Grape',
    'Honeydew',
    'Kiwi',
    'Lemon',
    'Mango',
    'Orange',
    'Papaya',
    'Pineapple',
    'Strawberry',
    'Watermelon',
    'Blueberry',
    'Blackberry',
    'Raspberry',
    'Peach',
    'Pear',
    'Plum',
    'Apricot',
    'Guava',
    'Lychee',
    'Pomegranate',
    'Dragonfruit',
    'Passionfruit',
    'Coconut',
    'Jackfruit'
  ]

  const handleChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const filteredItems = useMemo(() => {
    return items.filter((item) =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm, items])

  return (
    <div className="container">
      <div className="content">
        <h2>Fruit Filter</h2>

        <input
          type="text"
          placeholder="Search fruit..."
          value={searchTerm}
          onChange={handleChange}
        />

        <ul>
          {filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
