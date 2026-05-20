import { Link } from "react-router";
import { posts } from "../data/posts";

export default function Home() {

    return (
        <div>

      
        {posts.map(post => (
            <div key={post.id}>
                <Link to={`/post/${post.id}`}>{post.title}</Link>




            </div>
        ))}

        </div>

    );

}