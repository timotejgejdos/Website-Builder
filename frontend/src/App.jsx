import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Start from './pages/Start';
import './styles/layout/index.scss';

function App() {

  return (
    <>
      {/* <h1>First version of this project</h1> */}
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/get-started' element={<Start/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
