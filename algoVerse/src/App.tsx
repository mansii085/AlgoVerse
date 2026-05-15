import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from "./components/Navbar";
import Home from './pages/Home';
import About from './pages/About';
import Category from './pages/Category';
import Problems from './pages/Problems';
import ProblemDetail from './pages/ProblemDetail';
import Interview from './pages/Interview';
import StudyFlow from './pages/StudyFlow';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/category' element={<Category/>} />
          <Route path='/category/:categoryId' element={<Category/>} />
          <Route path='/problems' element={<Problems/>} />
          <Route path='/problem/:problemId' element={<ProblemDetail/>} />
          <Route path='/interview' element={<Interview/>} />
          <Route path='/study-flow' element={<StudyFlow/>} />
          <Route path='/about' element={<About/>} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;