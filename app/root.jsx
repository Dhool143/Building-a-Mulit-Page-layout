
import { Outlet, Link, Links, Meta, Scripts} from "react-router";
import stylesheet from "./app.css?url";

export const links = () => [
    { rel: "stylesheet", href: stylesheet},

];


export default function Root() {

    return (
       
        <html lang="ne"> 

        <head>
            <Meta/>
            <Links/>
        </head>
        <body>
        
        <nav className="navbar">
            <h1>My Blog</h1>
        <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>

        </div>
        </nav>
        <main className="container">
            <Outlet/>
        </main>
      
        <Scripts/>
        </body>




        </html>
       );

       }