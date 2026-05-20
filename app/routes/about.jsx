
export default function About(){
 return (
    <div>
        <h1>About This Blog</h1>
        <p>This blogs covers modren web development topics built with React Router v7.</p>

        <button onClick={() => navigate("/")} > Return to Feed</button>
    </div>

 );

}