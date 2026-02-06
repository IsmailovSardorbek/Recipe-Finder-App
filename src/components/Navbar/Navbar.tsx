import { faKitchenSet, faMoon, faSun } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './navbar.css'
import { Link } from 'react-router'
import { useContext } from 'react'
import Context from '../../context'

export default function Navbar() {
  const { theme, setTheme } = useContext(Context)

  return (
    <div className='site-nav'>
      <div className='container'>
        <div className='nav-content'>
          <div className='nav-left'>
            <FontAwesomeIcon icon={faKitchenSet} color='coral' fontSize={22} />
            <Link to='/'>
              <h2>Culinara</h2>
            </Link>
          </div>
          <div className='nav-right'>
            <FontAwesomeIcon
              icon={theme === 'dark' ? faSun : faMoon}
              cursor={'pointer'}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              color='#f8f8f8'
            />
          </div>
        </div>
      </div>
    </div>
  )
}
