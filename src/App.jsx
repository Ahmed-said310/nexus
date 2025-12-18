import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Adder from './pages/Add'
import FEED_DATA from './pages/feed'
import Navigation from './pages/navigation'
import Login from './pages/login'
import Register from './pages/register'
export default function App() {
  const [posts, setPosts] = useState(FEED_DATA)
  const addNewPost = (text) => {
    const newPost = { username: 'you', description: text }
    setPosts([newPost, ...posts])
  }

  return (
    <>
      <Navigation />
      <Routes>
        <Route path='/' element={<Home list={posts} />} /> 
        <Route path='/adder' element={<Adder adder={addNewPost} />} />
        <Route path='/Login' element = {<Login />}/>
        <Route path='/register' element = {<Register />}/>
      </Routes>
    </>
  )
}