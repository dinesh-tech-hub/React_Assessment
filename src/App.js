// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;






import React from 'react';
import Student from './Components/One'

function App() {
  return(
    <>
    <Student name="Ram" department="Artificial Intelligence" cgpa={9.8} />
    <Student name="Lakshman" department="Computer Science" cgpa={9.5} />
    </>
  )
}

export default App