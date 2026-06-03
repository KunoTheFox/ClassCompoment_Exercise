import { Component } from 'react';
import './App.css';

const student = {
  name: "Duc Binh",
  id: "HE204202",
  class: "SE2004-NJ",
  major: "Software Engineering", 
}

const hobbies = ["Drawing", "Play games", "Listen to Music"]

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isOnline: true,
      isDarkMode: false,
      likes: 0
    }
  }

  toggleStatus = () => {
    this.setState((prevState) => ({
      isOnline: !prevState.isOnline
    }))
  }

  toggleTheme = () => {
    this.setState((prevState) => ({
      isDarkMode: !prevState.isDarkMode
    }))
  }

  addLike = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1
    }))
  }

  render() {
    const { isOnline, isDarkMode, likes } = this.state;

    return (
      <div className={isDarkMode ? "dark-background" : "light-background"}>
        <img src="./src/assets/profile.png" alt="profileAvatar.png" className="pfpAvatar"/>
        <h1>{student.name}</h1>
        <p>Student ID: {student.id}</p>      
        <p>Class: {student.class}</p>
        <p>Major: {student.major}</p>

        <h2> Hobbies: </h2>
        <ul className="hobbies">
          {hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>

        <p>Status: <strong>{isOnline ? "Online" : "Offline"}</strong></p>

        <button onClick={this.toggleStatus}>Change Status</button>
        <button onClick={this.toggleTheme}> {isDarkMode ? "Light" : "Dark"} Mode </button>
        <br />
        <button id="likeBtn" onClick={this.addLike}>
          Like ({likes})
        </button>
      </div>
    );
  }
}

export default App;