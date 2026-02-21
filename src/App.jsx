import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./App.css";
import Register from "./components/Register";
import Login from "./components/Login";

function App() {
  return (
    <div className="w-[100%] h-screen flex items-center">
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path='/login' element = {<Login/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;