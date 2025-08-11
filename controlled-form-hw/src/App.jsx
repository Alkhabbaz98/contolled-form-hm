import { useState } from 'react'
import Bookshelf from './components/Bookshelf/Bookshelf'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [newBook, setNewBook] = useState({
    title: '',
    author:'',
  })

  const [books, setBooks] = useState([
    { title: 'Fourth Wing', author: 'Rebecca Yarros' },
    { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
  ]);

  function handleInputChange(event) {
    setNewBook({ ...newBook, [event.target.name]: event.target.value })
    // in order to take whatever's new in newBooks to be add to books: 
    setBooks([...books, newBook])
    // what do you need to add inside the brackets in order to add new "items" in the existing 
    // array which is (books) for now,  without deleting anything inside it ? 
    // setBooks([...books, newBook])
  }


  return (
    <>
      <h1>My Booshelf</h1>
      <Bookshelf inputChange={handleInputChange} />

    </>
  )
}

export default App
