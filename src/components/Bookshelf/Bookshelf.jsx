const Bookshelf = (props) => {
    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
            <h3>Add a Book</h3>
            <form onSubmit={props.handleSubmit}>
                <p>title:</p>
                <input  onChange={props.inputChange} name='title' value={props.newBook.title}/>
                <p>author: </p>
                <input onChange={props.inputChange} name='author' value={props.newBook.author}/>
                <button type="submit">Add book</button>
            </form>
            </div>
            
            <div className="bookCardsDiv">
                {props.books.map((book, index) => (
                    <div key={index}>
                        <hr />
                        <h4>{book.title}</h4>
                        <p>{book.author}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Bookshelf