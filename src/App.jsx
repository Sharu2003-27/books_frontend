import React from 'react'
import useFetch from './useFetch'
import Books from './components/Books'
import BookByTitle from './components/BookByTitle'
import BooksByAuthor from './components/BooksByAuthor'
import AddBookForm from './components/AddBookForm'


function App() {

  return (
    <div>
      <AddBookForm />
      <Books />
      <BookByTitle title="Shoe Dog" />
      <BooksByAuthor author="Charles Duhigg" />
    </div>
  )
}

export default App
