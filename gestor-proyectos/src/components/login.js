import { useState } from 'react';
import{useAuth} from '../contex/AuthContext';

import {useNavigate, Link} from 'react-router-dom';



const Login =()=>{

  const [email,setEmail] = useState('');

  const [password,setPassword] = useState('');

  const [error,setError] = useState('');

  const {login} = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (e)=>{

    e.preventDefault();

    setError('');

    try{

      await login(email,password);

      navigate('/');

    }catch(err){

      setError('Credenciales incorrectas');

      console.error(err);

    }

  };

  return(

      <div className='flex items-center justify-center

       min-h-screen bg-gray-100'>

        <div className='w-full max-w-md p-6 bg-white 

        rounded-lg shadow-md'>

          <h2 className='text-2xl font-semibold mb-4 text-center'>

            Iniciar Sesión

          </h2>

          {error && <p className='text-red-500 text-center mb-4'>{error}</p>}



          <form onSubmit={handleSubmit} className='space-y-4'>

            <div>

              <label className='block text-gray-700'>

                Email

              </label>

              <input type='email' value={email}

              onChange={(e)=>setEmail(e.target.value)}

              required className='w-full px-4 py-2 mt-1 border rounded-md focus:border-blue-400 focus:ring-blue-300'/>

              

            </div>

            <div>

              <label className='block text-gray-700'>

                Contraseña

              </label>

              <input type='password' value={password}

              onChange={(e)=>setPassword(e.target.value)}

              required className='w-full px-4 py-2 mt-1 border rounded-md focus:border-blue-400 focus:ring-blue-300'/>

            </div>

            <button type='submit' className='w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 '>

              Iniciar Sesión

            </button>

          </form>

          <p className='text-center text-gray-700 mt-4'>

            ¿No tienes una cuenta?

            <Link to ="/signup" className='text-blue-500 hover:underline'>

              Registrarse

            </Link>

          </p>          

        </div>  

      </div>

  );



};

export default Login;
