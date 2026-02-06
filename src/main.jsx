import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App'
import SearchCards from './components/reviews/SearchCards'
import ScrollToTop from './components/ScrollToTop'
import './index.css'
import AboutUs from './pages/AboutUs'
import BlogPage from './pages/BlogPage'
import ComingSoon from './pages/ComingSoon'
import CommunityPage from './pages/CommunityPage'
import ContactUs from './pages/ContactUs'
import FunZone from './pages/FunZone'
import GameReview from './pages/GameReview'
import Home from './pages/Home'
import Login from './pages/Login'
import MarioJump from './pages/MarioJump'
import MemoryMatch from './pages/MemoryMatch'
import MiniGames from './pages/MiniGames'
import PacManGame from './pages/PacManGame'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Profile from './pages/Profile'
import ReviewsPage from './pages/ReviewsPage'
import SnakeGame from './pages/SnakeGame'
import Store from './pages/Store'
import Trivia from './pages/Trivia'
import TriviaQuiz from './pages/TriviaQuiz'
// import Log from './components/sign-in/Log'
// import Error from './components/Error/Error'


const router=createBrowserRouter([
  {
    path:'/',
    element:(
    <>
      <ScrollToTop /> {/* Ensure ScrollToTop is always loaded */}
      <App />
    </>),
    errorElement:<Error />,
    children:[
      {
        path:'',
        element:<Home />
      },
      {
        path:'BlogPage/:id/:main_title',
        element:<BlogPage />
      },
      {
        path:'Store',
        element:<Store />
      },
      {
        path:'ContactUs',
        element:<ContactUs />
      },
      {
        path:'AboutUs',
        element:<AboutUs />
      },
      {
        path:'/search/:query',
        element:<SearchCards />
      },
      {
        path:'CommunityPage',
        element:<CommunityPage />
      },
      {
        path:'ReviewsPage',
        element:<ReviewsPage />
      },
      {
        path:'GameReview/:id/:title',
        element:<GameReview />
      },
      {
        path:'ComingSoon',
        element:<ComingSoon />
      },
      {
        path:'FunZone',
        element:<FunZone />
      },
      {
        path:'Trivia',
        element:<Trivia />
      },
      {
        path:'PrivacyPolicy',
        element:<PrivacyPolicy />
      },
      {
        path:'Mini-Games',
        element:<MiniGames />
      },
      {
        path:'Mini-Games/MemoryMatch',
        element:<MemoryMatch />
      },
      {
        path:'Mini-Games/SnakeGame',
        element:<SnakeGame />
      },
      {
        path:'Mini-Games/PacMan',
        element:<PacManGame />
      },
      {
        path:'Mini-Games/MarioJump',
        element:<MarioJump />
      },
      {
        path:'TriviaQuiz',
        element:<TriviaQuiz />
      },
      {
        path:'Profile',
        element:<Profile/>
      },
      {
        path:'Login',
        element:<Login />
      },
      
      
    ]
  }
  // ,{
  //   path:'/sign-in',
  //   element:<Log/>
  // }
]
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
