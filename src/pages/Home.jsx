import Post from './post'

export default function Home({ list }) {
  return (
    <div className="homepage">
      {list.map((item, index) => (
        <Post list={item} key={index} />
      ))}
    </div>
  )
}