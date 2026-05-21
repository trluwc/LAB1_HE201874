import anhcc from './assets/anhcc.jpg'
import { useState } from 'react'
import "./App.css";

function Header() {
  const Student = {
    name: "Trinh Van Luc",
    id: "He201874",
    age: 20,
    class: "HE201874",
    major: "Information Technology"
  }

  const Hobby = ["Football", "Traveling", "Cooking", "Reading", "Music"]

  const [isOnline, setOnline] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [likes, setLikes] = useState(0);

 
  const { name, id, age, class: className, major } = Student;

  return (
    <div className={isDark ? "app dark" : "app"}>
      <div className="card">

     
        <div className="avatar-wrap">
          <img src={anhcc} alt="anhcc" className="avt" width="100" height="100" />
        </div>

       
        <h2 className="name">{name}</h2>
        <p className="student-id"># {id}</p>
        <p className="class-major">{className} · {major}</p>
        <p className="age-text">Age: {age}</p>

        <hr className="divider" />

        
        <p className="section-label">Hobbies</p>
        <div className="hobbies">
          {Hobby.map((hobby, index) => (
            <span key={index} className="tag">{hobby}</span>
          ))}
        </div>

        <hr className="divider" />

       
        <div className="status-center">
          <button
            className={`online-btn ${isOnline ? 'online' : 'offline'}`}
            onClick={() => setOnline(!isOnline)}
          >
            {isOnline ? 'Online' : 'Offline'}
          </button>
        </div>

        <hr className="divider" />

       
        <div className="actions">
          <button className="like-btn" onClick={() => setLikes(likes + 1)}>
            <span className="heart"></span> Like
          </button>
        </div>
        <p className="total-likes">
          {likes === 0 ? 'Be the first to like!' : `${likes} ${likes === 1 ? 'like' : 'likes'}`}
        </p>

        <hr className="divider" />

       
        <div className="bottom-bar">
          <button className="btn dark-btn" onClick={() => setIsDark(!isDark)}>
            {isDark ? ' Light Mode' : 'Dark Mode'}
          </button>
        </div>

      </div>
    </div>
  )
}

function App() {
  return (
    <div><Header /></div>
  )
}

export default App
