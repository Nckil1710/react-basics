import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Profile from './components/Profile'
import Profile2 from './components/Profile2'
import Pr2 from './components/Profile'
import T from './components/T'

const htmlRoot= document.getElementById('root')
const reactRoot=createRoot(htmlRoot)
reactRoot.render(
  <StrictMode>
    <Profile2/>
  </StrictMode>,
)


