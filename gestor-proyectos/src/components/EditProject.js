import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useNavigate, useParams, Link } from 'react-router-dom';

const EditProject = () => {
 const { currentUser } = useAuth();

 const { id } = useParams(); // Obtener el id del proyecto de la URL

 const navigate = useNavigate();



 // Estados para el formulario

 const [nombreProyecto, setNombreProyecto] = useState('');

 const [descripcionProyecto, setDescripcionProyecto] = useState('');

 const [loading, setLoading] = useState(false);

 const [loadingData, setLoadingData] = useState(true);

 const [error, setError] = useState(null);





 // Obtener datos del proyecto cuando se monta el componente

 useEffect(() => {

  const fetchProject = async () => {

    if(!currentUser){

      alert('Debes iniciar sesión para editar un proyecto.');

      navigate('/login');

      return;

    }

   try {

    const docRef = doc(db, 'projects', id);

    const docSnap = await getDoc(docRef);



    if (docSnap.exists()) {

     const data = docSnap.data();

     // Validar que el proyecto pertenece al usuario actua

     setNombreProyecto(data.nombreProyecto);

     setDescripcionProyecto(data.DescripcionProyecto);

    } else {

     alert('Proyecto no encontrado.');

     navigate('/');

    }

   } catch (error) {

    console.error('Error al obtener el proyecto:', error);

    alert('Error al obtener el proyecto.');

    navigate('/');

   } finally {

    setLoadingData(false);

   }

  };

  fetchProject();

 }, [currentUser,id,navigate]);



 const handleSubmit = async (e) => {

  e.preventDefault();

  setLoading(true);

  try {

   const docRef = doc(db, 'projects', id);

   await updateDoc(docRef, {

    nombreProyecto,

    DescripcionProyecto: descripcionProyecto,

   });

   alert('Proyecto actualizado correctamente.');

   navigate('/');

  } catch (error) {

   console.error('Error al actualizar el proyecto:', error);

   alert('Error al actualizar el proyecto.');

  } finally {

   setLoading(false);

  }

 };



 if (loadingData){

   return <p>Cargando datos del proyecto...</p>;



 }

 if(error){

  return

 }



 return (

  <div className="flex items-center justify-center min-h-screen bg-gray-100">

   <div className="w-full max-w-md p-8 space-y-6 bg-white rounded shadow-md">

    <h2 className="text-2xl font-bold text-center">Editar Proyecto</h2>

    <form onSubmit={handleSubmit} className="space-y-4">

     <div>

      <label className="block text-gray-700">Nombre del Proyecto</label>

      <input

       type="text"

       value={nombreProyecto}

       onChange={(e) => setNombreProyecto(e.target.value)}

       required

       className="w-full px-4 py-2 mt-1 border rounded-md"

      />

     </div>

     <div>

      <label className="block text-gray-700">Descripción</label>

      <textarea

       value={descripcionProyecto}

       onChange={(e) => setDescripcionProyecto(e.target.value)}

       required

       className="w-full px-4 py-2 mt-1 border rounded-md"

       rows="4"

      />

     </div>

     <button

      type="submit"

      disabled={loading}

      className="w-full py-2 px-4 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"

     >

      {loading ? 'Actualizando...' : 'Actualizar Proyecto'}

     </button>

    </form>

    <p className="text-center text-gray-600 mt-4">

     <Link to="/" className="text-blue-600 hover:underline">

      Volver al Dashboard

     </Link>

    </p>

   </div>

  </div>

 );

};



export default EditProject;