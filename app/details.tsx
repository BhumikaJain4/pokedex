import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function Details() {
  const param = useLocalSearchParams();

  interface PokemonDetails {
    name: string;
    height: number;
    weight: number;
    stats: any[];
    img: string;
  }

  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);

  useEffect(() => {
    if (typeof param.name === "string") {
      fetchPokemonDetails(param.name);
    }
  }, [param.name]);

  async function fetchPokemonDetails(name: string) {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

      const data = await response.json();

      setPokemon({
        name: data.name,
        height: data.height,
        weight: data.weight,
        stats: data.stats,
        img: data.sprites.front_default,
      });
    } catch (error) {
      console.error("Error fetching pokemon:", error);
    }
  }

  return (
    <ScrollView>
      <View className="flex w-full h-screen items-center">
        {pokemon && (
          <>
            <Image
              source={{ uri: pokemon.img }}
              style={{ width: 200, height: 200 }}
            />
            <Text className="mt-15 text-6xl font-bold">{pokemon.name}</Text>
            <View className="mt-7 flex flex-row flex-wrap gap-5 justify-center text-lg mb-4 ">
              <Text className="bg-pink-300 p-5 text-lg rounded-lg">
                Height: {pokemon.height}
              </Text>
              <Text className="bg-purple-300 p-5 text-lg rounded-lg">
                Weight: {pokemon.weight}
              </Text>
            </View>
            <View>
              <Text className="bg-yellow-200 p-5 text-lg rounded-lg mt-4 mb-4 w-screen">
                Stats:
              </Text>
              <View className="flex flex-cols gap-2 justify-center text-lg">
                {pokemon.stats.map((stat) => (
                  <Text
                    key={stat.stat.name}
                    className="bg-green-300 p-5 text-lg rounded-lg"
                  >
                    {stat.stat.name}: {stat.base_stat}
                  </Text>
                ))}
              </View>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}
