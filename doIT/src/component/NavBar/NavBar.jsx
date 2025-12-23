import Logo from '/src/assets/logo.png'
import {Link } from 'react-router-dom'

function NavBar() {
  return (
    <div className='nav-bar'>
        <Link to='/'><img src={Logo} alt="" /></Link>
        <ul className='nav-title'>
            <Link to='/'><li>Home</li></Link>
            <li>About</li>
            <li>Pricing</li>
            <li>Contact</li>
        </ul>
       <Link to='/login'> <button>Sign in</button></Link>

    </div>
  )
}

export default NavBar