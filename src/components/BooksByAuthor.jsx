import useFetch from "../useFetch";


const BooksByAuthor = ({author}) => {

    const { data, loading, error } = useFetch(`https://books-backend-amber.vercel.app/books/${author}`)

    console.log(data);
    

    return (
        <div>
            <h2>Books by Charles Duhigg</h2>
           <ul>
            {data?.map((book) => (
                <li key={book._id}>{book.title}</li>
            ))}
            </ul>
        </div>
        
    )
}

export default BooksByAuthor