import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  interface Pokemon {
    name: string;
    image: string;
    image_back: string;
    types: PokemonType[];
  }

  interface PokemonType {
    type: {
      name: string;
      url: string;
    };
  }
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=40",
      );
      const data = await response.json();
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
            image_back: details.sprites.back_default,
            types: details.types,
          };
        }),
      );
      setPokemon(detailedPokemons);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  const colourbyType = {
    fire: "#EE8130",
    water: "#7cd2fa",
    grass: "#7cfa9b",
    bug: "#A6B91A",
    electric: "#edf069",
    ground: "#9cc26a",
    ice: "#00FFFF",
    dragon: "#FF8C00",
    poison: "#8c508a",
    fairy: "#FFB6C1",
    normal: "#b2b3b0",
  };

  return (
    <ScrollView contentContainerClassName="items-center py-5 ">
      {pokemon.map((poke) => (
        <Link
          key={poke.name}
          href={{ pathname: "/details", params: { name: poke.name } }}
          style={{
            backgroundColor: colourbyType[poke.types[0].type.name] + 50,
          }}
          className="rounded-3xl px-8 mb-3"
        >
          <View className="pt-5 flex flex-col justify-center items-center">
            <Text className="text-4xl font-bold">{poke.name}</Text>
            <Text className="text-lg  text-gray-600 ">
              {poke.types[0].type.name}
            </Text>
            <View className="flex flex-row">
              <Image
                source={{ uri: poke.image }}
                style={{ width: 150, height: 150 }}
              />

              <Image
                source={{ uri: poke.image_back }}
                style={{ width: 150, height: 150 }}
              />
            </View>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}
