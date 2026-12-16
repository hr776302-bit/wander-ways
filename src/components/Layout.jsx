import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
export default function Layout(){
 const {user,logout}=useApp(); const navigate=useNavigate();
 const leave=()=>{logout();navigate('/login');};
 return <><header className="topbar"><NavLink to="/" className="brand"><span className="brand-mark">W</span><span>Wander <b>Ways</b><small>FIND YOUR SOMEWHERE</small></span></NavLink><nav className="navlinks"><NavLink to="/">Home</NavLink><NavLink to="/discover">Discover</NavLink><NavLink to="/planner">Plan a trip</NavLink><NavLink to="/my-trips">My trips</NavLink></nav><div className="nav-user"><span className="avatar">{user?.name?.charAt(0)?.toUpperCase()||'W'}</span><span className="user-name">{user?.name?.split(' ')[0]}</span><button className="text-button" onClick={leave}>Log out</button></div></header><main><Outlet/></main><footer className="footer"><div className="footer-brand">Wander Ways</div><p>Thoughtful journeys begin with a little curiosity.</p><span>© {new Date().getFullYear()} Wander Ways · Made for curious travellers</span></footer></>;
}
