import { Link, Outlet } from 'react-router-dom'
const contents = [
  { id: 1, title: 'html', desc: 'html 공부' },
  { id: 2, title: 'js', desc: 'js 공부' },
  { id: 3, title: 'css', desc: 'css 공부' },
]

const Topics = () => {
  const list = [

  ]
  for (let i = 0; i < contents.length; i++) {
    list.push(<li key={contents[i].id}><Link to={`/topics/${contents[i].id}`}>{contents[i].id}</Link></li>)
  }
  return (
    <div>
      <ul>{list}</ul>
      <Outlet>

      </Outlet>
    </div>
  )
}

export default Topics