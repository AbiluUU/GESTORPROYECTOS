import{BrowserRouter as Router, Routes, Route,Navigate} from 'react-router-dom';
import { useAuth } from './contex/AuthContext';
import Login from './components/Login';
import SignAuth from './components/SignAuth';
import Dashboard from './components/Dashboard';
import CreateProject from './components/CreateProject';
import { Children } from 'react';

const PrivateRouter =({Children})=>{
  const {currentUser}=useAuth();
    return currentUser?Children: <Navigate to='/login'/>
}
function App(){
  return(
    <Router>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<SignAuth/>}/>
        <Route path='/' element={
          <PrivateRouter>
            <Dashboard/>
            </PrivateRouter>
          }/>
        <Router path="/createproject" element={
          <PrivateRouter>
            <CreateProject/>;
          </PrivateRouter>
        }/>
      </Routes>
    </Router>
    );
};
export default App();