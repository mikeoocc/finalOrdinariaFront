'use client'

import api from "@/api/api"
import { Character } from "@/app/types/RyM"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useEffectEvent, useState } from "react"
import "./page.css"

const CharacterDetailPage = () => {

    const { id } = useParams()

    const [character, setCharacter] = useState<Character | null>(null)
    const [ error, setError ] = useState<boolean>(false)
    const [ loading, setLoading ] = useState<boolean>(true)

    const router = useRouter()

    const fetchCharacterByID = () => {
        api.get(`/character/${id}`)
        .then((e) => setCharacter(e.data))
        .catch(() => setError(true))
        .finally(() => {
            setError(false)
            setLoading(false)
        })
    }

    useEffect(() => {
        fetchCharacterByID()
    })

    if(error){return <h1>Error. . .</h1>}
    if(loading){return <h1>Loading. . .</h1>}

    return (
        <div className="contenedorTotal">
            {character && 
            
                <div className="contenedorDetailCharacter">
                    
                    <h1>{character.name}</h1>
                    <p>{character.id}</p>
                    <p>{"Gender: " + character.gender}</p>
                    <p>{"Status: " + character.status}</p>
                    <p>{"Species: " + character.species}</p>
                    <p>{"Origin: " + character.origin.name}</p>
                    <p>{"Location: " + character.location.name}</p>
                    <button className="butonBack" onClick={() => router.back()}>HOME</button>
                </div>
            
            }
        </div>
    )

}

export default CharacterDetailPage