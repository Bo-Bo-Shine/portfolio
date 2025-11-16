import React from "react";
import { BrowserRouter as Router,Route,Routes,Link,useParams } from "react-router-dom";

const post= [ 
  {
  id : 1 ,
  title: "Understanding React Components",
  content: "React components are reusable building blocks of a UI. They can be functional or class-based."},
  
  {id : 2 ,
  title: "React Router Made Easy",
  content: "React Router helps you create single-page applications with multiple routes.React components are reusable building blocks of a UI. They can be functional or class-based."},

  {id : 3 ,
  title: "Using useParams Hook",
  content: "useParams allows you to read dynamic URL segments and render related data."}  
]

function Navbar(){
  return(
    <nav style={{padding:"10px",  background:"black", color:"white", display:"flex", gap:"20px"}}>
      <Link to="/">Home</Link>
      <Link to="/Blog">Blog</Link>
      <Link to="/About">About</Link>

    </nav>
  )
}

function Home(){
  return(
    <div>
      <h2>Welcome to My React Blog</h2>
      <p>This is a simple blog built using React Router.</p>
      <Link to="/Blog" >Go to Blog</Link>
    </div>
  )
}

function Bloglist(){
  return(
    <div style={{padding:"15px"}}>
      <h2>All Blog Posts</h2>
      <ul>
        {post.map((p)=>(
          <li key={p.id}>
            <Link to={`/Blog/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Blogdetail(){
  const{id}=useParams();
  const pool = post.find((p)=> p.id === parseInt(id));

  if(!pool) 
    return(<h2>Post not found.</h2>);

  return(
    <div style={{padding:"20px"}}>
      <h2>{pool.title}</h2>
        <p>{pool.content}</p>
      <Link to="/Blog">Back To Blog</Link>
    </div>
  )}

function About(){
  return(
    <div>
      <h2>About This Blog</h2>
      <p>this is day <b>23</b> and leraned about <code>useEffect</code>and <code>useparams</code></p>

    </div>
  )
}



export default function App(){
  return(
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Blog" element={<Bloglist/>}></Route>
        <Route path="/Blog/:id" element={<Blogdetail/>}></Route>
       <Route path="/About" element={<About/>}></Route>
      </Routes>

    </Router>

  )
}
