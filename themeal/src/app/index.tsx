import axios from "axios";
import { useEffect, useState } from "react";
import { Button, FlatList, Image, StyleSheet, Text, TextInput, View } from "react-native";


export default function HomeScreen() {

  const [api, setApi] = useState ([])
  const [value, setValue] = useState ("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [get, setGet] = useState({})

  useEffect(() => { 
    axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood`).then((resp) => {
        setApi(resp.data)
        setLoading(false);
        setError(false)
        })
        .catch(error => {
          console.error("Erro ao buscar receitas:", error);
          setLoading(false);
          setError(true)
      });
  }, []);
 
  const requestApi = async () => {
    if(!value.length){
      setGet({})
      setError(true)
      return
    }
    await axios.get(` https://www.themealdb.com/api/json/v1/1/search.php?s=${value}`).then((resp) => {
      setGet(resp.data)})
      setError(false)
  }

  console.log(get)

  return (
    <View style={styles.container}>

{
  get?.meals?.length ? 
  <>
    <Image
      source={{uri:  get?.meals[0]?.strMealThumb}}
      style={styles.image}
    />
  </>
  :
  <FlatList
        data={api.meals}
        keyExtractor={(item) => item.idMeal}
        style={styles.scrollStyle}
        renderItem={({item}) => {
          return (
            <View>
              <Text>{item.strMeal}</Text>
              <Image 
                source={{uri: item.strMealThumb}}
                style={styles.image}
              />
            </View>
          )
        }}
     />
}
      
      <TextInput
      style={styles.input}
      onChangeText={setValue}
      value={value}
      placeholder="Pesquise uma comida"
    />

    <Button
      onPress={requestApi}
      title="Buscar"
      color="orange"
    />

    <Text style={styles.input}> {get?.strMeal} </Text>
    {error && <Text>Deu erro</Text>}


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },

  scrollStyle: {
    width: '80%'
  },

  contentList: {
    height: 52,
    width: '100%',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  },

  image: {
    width: 200,
    height: 200
  }
  
})
