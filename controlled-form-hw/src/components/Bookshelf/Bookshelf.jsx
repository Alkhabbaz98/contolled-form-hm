const Bookshelf = (props) => {
    return (
        <div className="bookshelfDiv">
            <div className="formDiv">
                <h3>Add a Book</h3>
                <p>title:</p>
                <input  onChange={props.inputChange} name='title'/>
                <p>author: </p>
                <input onChange={props.inputChange} name='author' />
            </div>
            <div className="bookCardsDiv">{/* Book cards will display here */}</div>
        </div>
    )
}
export default Bookshelf