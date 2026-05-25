'use client'

import "./page.css"

type Props = {
    gender: string,
    status: string,
    setGender: React.Dispatch<React.SetStateAction<string>>,
    setStatus: React.Dispatch<React.SetStateAction<string>>,
    setName: React.Dispatch<React.SetStateAction<string>>,
    fetch: () => void,
    setPage: React.Dispatch<React.SetStateAction<number>>
}

const Filters = (props: Props) => {

    const { gender, status, setGender, setStatus, setName, fetch, setPage } = props

    const filtrarStatus = () => {

        switch(status){
            case "Status": setStatus("Alive"); break;
            case "Alive": setStatus("Dead"); break;
            case "Dead": setStatus("unknown"); break;
            case "unknown": setStatus("Status"); break;
        }

    }

    const filtrarGender = () => {

        switch(gender){
            case "Gender": setGender("Male"); break;
            case "Male": setGender("Female"); break;
            case "Female": setGender("Genderless"); break;
            case "Genderless": setGender("unknown"); break;
            case "unknown": setGender("Gender"); break;
        }

    }

    return (
        <div className="contenedorFiltros">
            <button className="botonFiltro" onClick={() => {filtrarStatus(); setPage(1)}}>{status}</button>
            <button className="botonFiltro" onClick={() => {filtrarGender(); setPage(1)}}>{gender}</button>
            <input className="inputNombre" placeholder="Buscar por nombre" onChange={(e) => setName(e.target.value)}></input>
            <button className="botonBuscar" onClick={() => {setPage(1); fetch()}}>Buscar</button>
      </div>
    )
}

export default Filters

