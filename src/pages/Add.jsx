import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Add({ adder }) {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const handlePost = () => {
    if (value.trim()) {
      adder(value);
      setValue('');
      navigate('/');
    }
  };

  return (
    <div className="adder">
      <h2>Create Post</h2>
      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <input 
          type="text" 
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="What's on your mind?"
          value={value}
          style={{ paddingTop: '28px', paddingBottom: '12px',color: 'white' }}
        />
        <label 
          style={{
            position: 'absolute',
            left: '20px',
            top: isFocused || value ? '8px' : '3px',
            fontSize: isFocused || value ? '12px' : '16px',
            color: isFocused ? 'var(--accent-electric-blue)' : 'var(--text-secondary)',
            transition: 'all 0.3s ease',
            pointerEvents: 'none',
            fontWeight: isFocused ? '600' : '400'
          }}
        >
          Share your thoughts...
        </label>
      </div>
      <button 
        onClick={handlePost}
        disabled={!value.trim()}
      >
        Publish Post
      </button>
    </div>
  );
}