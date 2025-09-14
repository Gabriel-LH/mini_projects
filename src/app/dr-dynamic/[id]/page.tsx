/* eslint-disable @next/next/no-img-element */
import { Character } from "@/models/Character.model";



interface IPropsSingleCharacter {
    params: Promise<{id: string}>}

    const getCharacters = async (id: string) => {
    const requestApi = await fetch(`https://dragonball-api.com/api/characters/${id}`);
    const data: Character = await requestApi.json();
    return data;
    }

  
const SingleCharacterById = async ({params}: IPropsSingleCharacter) => {

  const { id } = await params;
  const data = await getCharacters(id)

  return (
    <div>
        <header className="bg-slate-900 text-white p-5 text-center">
            <h1>DragonBallApiPage</h1>
        </header>
        <div className="p-5">
          <h1 className=" text-center  font-bold">{data.name}</h1>
          <p className="text-sm">{data.description}</p>
        </div>
      <div className="p-5">
        {
         data.transformations.length == 0 && (
          <p>No se encontro información</p>
         )
        }

        {
          data.transformations.length > 0 && (
            <div className="grid grid-cols-3 gap-5">
              {
                data.transformations.map((transformation) => {
                  return (
                    <div className="p-5  mx-auto bg-slate-200 rounded-2xl" key={transformation.id}>
                      <img className="h-50 w-25" src={transformation.image} alt={transformation.name} width={200} height={200}/>
                      <h3 className="font-bold">{transformation.name}</h3>
                    </div>
                  )
                })
              }
            </div>
        )}
        
      </div>
        <div className="p-5">
          <h1 className=" text-center  font-bold">{data.originPlanet.name}</h1>
          <p className="text-sm">{data.originPlanet.description}</p>
        </div>
         <div  className=" flex p-5 justify-center text-center items-center" >
        <img src={data.originPlanet.image} alt={data.originPlanet.name} width={200} height={200}/>
        </div>
    </div>
  )
}

export default SingleCharacterById