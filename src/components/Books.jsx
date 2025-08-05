import React, { useState } from "react";
import  useFetch  from "../useFetch";

const Books = () => {
    const [successMessage, setSuccessMessage] = useState("")
    const { data, loading, error } = useFetch("https://books-backend-amber.vercel.app/books")
      
    // console.log(data);

    const deleteHandle = async (bookId) => {
        try {
            const response = await fetch(`https://books-backend-amber.vercel.app/books/${bookId}`,
                { method: "DELETE" },
            )

            if (!response.ok) {
                throw "Failed to delete a book."
            }

            const data = await response.json()
            if (data) {
               setSuccessMessage("Book deleted successfully.")
               window.location.reload()
            }
        } catch (error) {
            console.log(error); 
        }
    }
    
        return (

        <div>
            {loading && <p>Loading...</p>}
            {data?.error && <p>{data?.error}</p>}
            <h2>All Books</h2>
            <ul>
                {data?.map((book) => (
                    <li key={book._id}>{book.title}
                        <button onClick={() => deleteHandle(book._id)}>Delete</button>
                    </li>
                ))}
            </ul>
            <p>{successMessage}</p>
        </div>
    )
}

export default Books