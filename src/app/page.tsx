'use client'

import { useEffect, useState } from "react";
import { APIresponse } from "./types/RyM";
import api from "@/api/api";
import CharacterComponent from "./components/CharacterComponent/page";
import Paginator from "./components/Paginator/page";
import "./page.css"
import Filters from "./components/Filters/page";

export default function Home() {

  const [ page, setPage ] = useState<number>(1)
  const [ results, setResults ] = useState<APIresponse | null>(null)

  const [ error, setError ] = useState<boolean>(false)
  const [ loading, setLoading ] = useState<boolean>(true)

  const [ status, setStatus ] = useState<string>("Status")
  const [ gender, setGender ] = useState<string>("Gender")
  const [ name, setName ] = useState<string>("")

  const fetch = () => {

    let aux = ""

    if(name !== ""){

      if(status !== "Status" && gender !== "Gender"){

        aux = `/character?page=${page}&name=${name}&status=${status}&gender=${gender}`
      
      } else if (status !== "Status" && gender === "Gender") {

        aux = `/character?page=${page}&name=${name}&status=${status}`

      } else if (status === "Status" && gender !== "Gender") {

        aux = `/character?page=${page}&name=${name}&gender=${gender}`

      } else {

        aux = `/character?page=${page}&name=${name}`

      }

    } else {

      if(status !== "Status" && gender !== "Gender"){

        aux = `/character?page=${page}&gender=${gender}&status=${status}`

      } else if (status !== "Status" && gender === "Gender") {

        aux = `/character?page=${page}&status=${status}`

      } else if (status === "Status" && gender !== "Gender") {

        aux = `/character?page=${page}&gender=${gender}`

      } else {

        aux = `/character?page=${page}`

      }

    }

    if(aux){
      api.get(aux)
      .then((e) => setResults(e.data))
      .catch(() => setError(true))
      .finally(() => {
        setError(false)
        setLoading(false)
      })
    }

    console.log(aux)

  }

  useEffect(() => {
    fetch()
  }, [page, status, gender])

  if(error){return <h1>Error. . .</h1>}
  if(loading){return <h1>Loading. . .</h1>}

  return (
    <div className="contenedorTotal">
      <h1 className="titulo">RRRRRICARDOOOO</h1>
      <h2 className="subtitulo">FILTROS</h2>
      <Filters status={status} gender={gender} setStatus={setStatus} setGender={setGender} setName={setName} fetch={fetch} setPage={setPage}/>
      <div className="contenedorCharacters">
        {results && results.results.map((e) => (<CharacterComponent key={e.id} id={e.id} name={e.name} status={e.status} gender={e.gender} image={e.image}/>))}
      </div>
      <Paginator page={page} setPage={setPage} pages={results?.info.pages} next={results?.info.next} prev={results?.info.prev}/>
    </div>
  );
}
