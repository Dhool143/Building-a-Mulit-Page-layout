import {useParams, useNavigate} from "react-router";
import { posts } from "../data/posts";

export default function PostView() {

        const { postId } = useParams();
        const navigate = useNavigate();
        const post = posts.find( p => p.id  === Number(postId));


        if(!post) {
            return(
                <div>
                    <h2>Post Not Found</h2>
                    <button onClick={() => navigate("/")} > Go Home</button>

                </div>

            );
        }

        return (
            <div>
                <h1>{post.title}</h1>
                <p>{post.content}</p>
                 <button onClick={() => navigate("/")}>  Return to Feed </button> 
                




            </div>



        );
     }