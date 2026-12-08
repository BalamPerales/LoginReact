import { useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'


const Personaje = () => {

    const { id } = useParams()
    const [datos, setDatos] = useState({})
   
    useEffect(() => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then((respuesta) => {
                return respuesta.json()
            })
            .then((respuestaJSON) => {
                setDatos(respuestaJSON)
            })
            .catch((error) => {
                console.log(error)
            })
            .finally(() => {
                console.log("Fin de la consulta fetch")
            })
    }, [id])
    
    return (
        <div className="col-md-3 mt-5">
            <div className="card w-150 p-3" style={{ height: '500px' }}>
                <div className="card-img text-center">
                    <img className="rounded-circle w-50" src={datos.image} alt={datos.name}/>
                </div>
                <div className="card-body">
                    
                    <h5>EL personaje que tiene el id {id} es:</h5>
                    <h5 className="card-title">{datos.name}</h5>
                    <p>ID: {datos.id}</p>
                    <p>Género: {datos.gender}</p>
                    <p>Especie: {datos.species}</p>
                    <p>Estado: {datos.status}</p>
                    
                </div>
            </div>
        </div>
    )
}

export default Personaje;