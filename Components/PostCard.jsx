
function PostCard(props) {
    return (
        <div className="post-card">

            <img src={props.image} alt={props.title} />

            <div className="post-details">

                <h2>{props.title}</h2>

                <p>By {props.author}</p>

                <p>{props.date}</p>

                <p>{props.excerpt}</p>

                <button>Read More</button>

            </div>

        </div>
    );
}

export default PostCard;
