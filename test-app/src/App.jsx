import './App.css'
import cat from './assets/cat.jpg'

function App() {

  const yourName = "Paxtyn";

  const currentYear = 2026;

  const color = "blue";

  return (

    <div style = {{color:"blue"}}>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <ul>Three things I'm excited to learn:
        <li>How components work</li>
        <li>How interactive a userface can be with React</li>
        <li>How to build a website using javascript</li>
      </ul>
      
      <p>My favorite color is {color}</p>

    <img src ={cat} alt="cat" />

    </div>

  );

}


export default App;
