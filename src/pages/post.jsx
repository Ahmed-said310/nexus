import { useState } from 'react';

export default function Post({ list }) {
  const [like, setLike] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleLike = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setLike(!like);
      setTimeout(() => setIsAnimating(false), 400);
    }
  };

  return (
    <div className="listofposts">
      <p>{list.username}</p>
      <hr />
      <p>{list.description}</p>
      <button 
        onClick={handleLike}
        className={isAnimating ? 'like-animation' : ''}
      >
        {like ? '❤️' : '🤍'}
        <span>{like ? 'Liked' : 'Like'}</span>
      </button>
    </div>
  );
}