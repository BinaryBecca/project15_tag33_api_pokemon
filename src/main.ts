import "./css/style.css"
import type { IPokemonList, IPokemonResult, IPokemonDescription } from "./interfaces/IPokemon"
import type { IType, ITypeDescription, ITypeResult, IPokemon, IGeneration } from "./interfaces/IType"

// https://pokeapi.co/api/v2/pokemon?limit=151&offset=0
const BASE_URL = `https://pokeapi.co/api/v2`
const POKEMON_URL = `${BASE_URL}/pokemon?limit=151`
const TYPE_URL = `${BASE_URL}/type/`

const openingPage = document.getElementById("openingPage") as HTMLDivElement
const clickTheBall = document.getElementById("clickTheBall") as HTMLAnchorElement
const flyingPikachuPage = document.getElementById("flyingPikachuPage") as HTMLDivElement
const clickFlyingPikachu = document.getElementById("clickFlyingPikachu") as HTMLAnchorElement
const mainPage = document.getElementById("mainPage") as HTMLDivElement

const searchBar = document.getElementById("searchBar") as HTMLInputElement
const pokemonTypes = document.getElementById("pokemonTypes") as HTMLSelectElement
const pokemonResult = document.getElementById("pokemonResult") as HTMLDivElement

mainPage.style.display = "none"
flyingPikachuPage.style.display = "none"

clickTheBall.addEventListener("click", () => {
  openingPage.innerHTML = ""
  flyingPikachuPage.style.display = "flex"
  // mainPage.style.display = "flex"

  // document.body.style.cursor = 'url("../public/pokeball_cursor.cur")'
})

clickFlyingPikachu.addEventListener("click", () => {
  flyingPikachuPage.innerHTML = ""
  mainPage.style.display = "flex"
})
// #show all pokemon
async function showAllPokemon() {
  try {
    const resp = await fetch(POKEMON_URL)
    const { results } = (await resp.json()) as IPokemonList

    results.forEach(async (pokemon: IPokemonResult) => {
      const allPokemonContainer = document.createElement("div") as HTMLDivElement
      allPokemonContainer.innerHTML = await displayPokemon(pokemon)
      pokemonResult.appendChild(allPokemonContainer)
    })
  } catch (error) {
    console.error(error)
  }
}

showAllPokemon()

// #search
async function displayPokemon(pokemon: IPokemonResult): Promise<string> {
  const pokemonUrl = pokemon.url
  try {
    const resp = await fetch(pokemonUrl)
    // console.log(resp)
    const pokemonDescription = (await resp.json()) as IPokemonDescription
    // console.log(typeDescription)
    // FFEA00
    const resultAsString = `
    <div class="flex flex-col justify-center items-center border p-3 m-3 w-50 h-60 rounded-2xl">
  <div class="flex justify-center items-center bg-gradient-to-b from-[#f5f5dc] to-[#ffea0056] overflow-hidden w-full"> <img src="${pokemonDescription.sprites.front_default}" alt="${pokemonDescription.name}" class="w-40"></div>
    <div class="flex flex-row gap-3">
    <p class="font-bold text-xs">${pokemonDescription.id}</p>
    <p class="font-bold text-xs">${pokemonDescription.name}</p>
    </div>
    </div>
    `
    return resultAsString
  } catch (error) {
    console.error(error)
    return `<p>Upps, no Pokémon found</p>`
  }
}

searchBar.addEventListener("keypress", async (event) => {
  if (event.key === "Enter") {
    pokemonResult.innerHTML = ""
    const searchBarValue = searchBar.value.trim().toLowerCase()
    // const filteredPokemon = results.filter((pokemon: IPokemonResult) =>
    //   pokemon.name.toLowerCase().includes(searchBarValue)
    try {
      const resp = await fetch(POKEMON_URL)
      // console.log(resp)
      const { results } = (await resp.json()) as IPokemonList
      // console.log(results)
      const filteredPokemon = results.filter((pokemon: IPokemonResult) =>
        pokemon.name.toLowerCase().includes(searchBarValue)
      )
      filteredPokemon.forEach(async (pokemon: IPokemonResult) => {
        const typeContainer = document.createElement("div") as HTMLDivElement
        typeContainer.innerHTML = await displayPokemon(pokemon)
        pokemonResult.appendChild(typeContainer)
      })
      // for (const pokemon of filteredPokemon) {
      //   const typeContainer = document.createElement("div") as HTMLDivElement
      //   typeContainer.innerHTML = await displayPokemon(pokemon)
      //   pokemonResult.appendChild(typeContainer)
      // }
    } catch (error) {
      console.error(error)
    }
  }
})

// #select
async function displayPokemonType(type: ITypeResult): Promise<string> {
  //   export interface ITypeResult {
  //   name: string
  //   url: string
  // }
  const typeUrl = type.url
  try {
    const resp = await fetch(typeUrl)
    // console.log(resp)
    const typeDescription = (await resp.json()) as ITypeDescription
    // console.log(typeDescription)

    // console.log(typeDescription.pokemon)
    const individualPokemon = typeDescription.pokemon

    individualPokemon.forEach(async (pokemonObj) => {
      const pokemonContainer = document.createElement("div") as HTMLDivElement
      pokemonContainer.innerHTML = await fetchTypePokemon(pokemonObj.pokemon.url)
      pokemonResult.appendChild(pokemonContainer)

      // console.log(pokemon.pokemon)
      // console.log(emptyPokemonArray)
    })
    const resultAsString = `
    `
    return resultAsString
  } catch (error) {
    console.error(error)
    return `<p>Upps, no Pokémon found</p>`
  }
}

async function fetchTypePokemon(pokemonURL: string) {
  console.log(POKEMON_URL)
  try {
    const pokemonResp = await fetch(pokemonURL)
    const pokemonJSON = await pokemonResp.json()

    const resultAsString = `
      <div class="flex flex-col justify-center items-center border p-3 m-3 w-50 h-60 rounded-2xl">
  <div class="flex justify-center items-center bg-gradient-to-b from-[#f5f5dc] to-[#ffea0056] overflow-hidden w-full"> <img src="${pokemonJSON.sprites.front_default}" alt="${pokemonJSON.species.name}" class="w-40"></div>
    <div class="flex flex-row gap-3">
    <p class="font-bold text-xs">${pokemonJSON.id}</p>
    <p class="font-bold text-xs">${pokemonJSON.species.name}</p>
    </div>
    </div>
    `
    console.log(pokemonJSON)
    return resultAsString
  } catch (error) {
    console.error(error)
    return `<p>Upps, no Pokémon found</p>`
  }
}

pokemonTypes.addEventListener("change", async () => {
  pokemonResult.innerHTML = ""
  const chosenType = pokemonTypes.value

  try {
    const resp = await fetch(TYPE_URL)
    // console.log(resp)
    const { results } = (await resp.json()) as IType
    // console.log(results)

    results.forEach(async (pokemonType: ITypeResult) => {
      // console.log(pokemonType)
      if (pokemonType.name === chosenType) {
        console.log(pokemonType.name)
        const typeContainer = document.createElement("div") as HTMLDivElement
        typeContainer.innerHTML = await displayPokemonType(pokemonType)
        pokemonResult.appendChild(typeContainer)
      }
    })
  } catch (error) {
    console.error(error)
  }
})
