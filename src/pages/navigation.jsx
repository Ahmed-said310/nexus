import { useNavigate } from "react-router-dom";

export default function Navigation() {
  const navigate = useNavigate();
  function navigator(){
    const existing = localStorage.getItem('token');

    if(existing){
        navigate('/adder')
    }
    else{
        navigate('/register')
    }
  }
  const existing = localStorage.getItem('token')
  return (
    <nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div 
          style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, var(--primary-deep-blue), var(--accent-electric-blue))',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-on-dark)',
            fontWeight: 'bold',
            fontSize: '18px',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/')}
        >
          N
        </div>
        <h2 onClick={() => navigate('/')}>Nexus</h2>
      </div>
      <button onClick={navigator}>+ Create New Post</button>

      {existing? '': <button onClick={() => navigate('/Login')}>Login</button>}
    </nav>
  );
}