
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'

import './App.css'
import Home from './component/Home';
import Topics from './component/Topics';
import Contact from './component/Contact';
import Login from './component/Login';
import Topic from './component/Topic';
import LoginResult from './component/LoginResult';

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>react-router-dom  예제</h1>
        <ul>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/topics'>Topics</Link></li>
          <li><Link to='/contact'>Contact</Link></li>
          <li><Link to='/login'>Login</Link></li>
        </ul>
      </div>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/topics' element={<Topics />}>
          <Route path=':id' element={<Topic />}></Route>
        </Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/login' element={<Login />}>
          <Route path='result/:id/:pw' element={<LoginResult />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>


  )
}

export default App
