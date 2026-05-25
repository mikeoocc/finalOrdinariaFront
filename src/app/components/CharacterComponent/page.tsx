'use client'

import { useRouter } from "next/navigation"

type Props = {
    id: number,
    name: string,
    status: string,
    gender: string,
    image: string
}

const CharacterComponent = (props: Props) => {

    const { id, name, status, gender, image } = props

    const router = useRouter()

    return (
        <div className="etiquetaCharacter" onClick={() => router.push(`/character/${id}`)}>
            <img src={image}></img>
            <div className="infoBasica">
                <h1>{name}</h1>
                <p>{status}</p>
                <p>{gender}</p>
            </div>
        </div>
    )

}

export default CharacterComponent