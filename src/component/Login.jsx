import { useState } from "react"
import { Link, Outlet } from "react-router-dom"

const Login = () => {
  const [user, setUser] = useState({
    id: '',
    pw: ''
  })
  return (
    <div>
      <div>Login</div>
      <input type="text" onChange={(e) => { setUser({ id: e.target.value, pw: user.pw }) }} /><br />
      <input type="password" onChange={(e) => { setUser({ id: user.id, pw: e.target.value }) }} /><br />
      <Link to={`/login/result/${user.id}/${user.pw}`}>로그인</Link>
      <Outlet>
        
      </Outlet>
    </div>
  )
}

export default Login

