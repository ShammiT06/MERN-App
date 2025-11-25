import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native'
import { useEffect, useState } from 'react'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

const { width, height } = Dimensions.get('window')

export default function UnHappy() {

  const [userId, setUserId] = useState("")
  const [selected, setSelected] = useState("Happy")
  const router = useRouter()
  const emotions = ["Happy", "UnHappy", "Normal", "Sad", "Angry"]
  let emotionColour = "#018955"


  useEffect(() => {
    const fetchUser = async () => {
      const uservalue = await AsyncStorage.getItem("userId")
      setUserId(uservalue)
      console.log(uservalue)
    }
    fetchUser()
  }, [])

  const handleEmotions = () => {
    try {
      const res = axios.post("https://calmness-app-full-stack.onrender.com/api/emotions", {
        userId: userId,
        emotions: selected
      })
      router.push({
        pathname: "/(journal)/HealthScore",
        params: {
          emotion: selected,
          color: emotionColour
        }
      })
    } catch (error) {
      console.log(error)

    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>How are you feeling today ?</Text>
        <Text style={styles.subHeaderText} className='font-one'>Happy</Text>
      </View>

      <View style={styles.happyContainer}>
        <Image
          source={require("../../assets/Journal/Happy.png")}
          style={styles.image}
          resizeMode='contain'
        />

        <View style={styles.buttons}>
          {emotions.map((item) => {
            const isSelected = selected === item

            return (
              <TouchableOpacity
                key={item}
                style={[styles.btn, isSelected && styles.selectedBtn]}
                onPress={() => {
                  setSelected(item)

                  router.push({
                    pathname: `/(journal)/${item}`,
                    params: { selectedEmotion: item }
                  })
                }}
              >
                <Text style={[styles.btnText, isSelected && styles.selectedText]}>
                  {item}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity style={styles.confirmBtn} onPress={handleEmotions}>
          <Text style={styles.confirmText}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: height * 100,
    backgroundColor: "#EBFFF7",
  },
  header: {
    marginTop: 60,
    alignItems: "center",
  },
  headerText: {
    fontSize: 24,
    marginTop: 3,
    textAlign: "center",
  },
  subHeaderText: {
    fontSize: 30,
    color: "#018955",
    marginTop: 5,
  },
  happyContainer: {
    flex: 1,
    backgroundColor: "#018955",
    marginTop: 23,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.80,
    height: 400,
  },
  buttons: {
    width: width * 0.99,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 30,
  },
  btn: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 30,
    margin: 10,
  },
  selectedBtn: {
    backgroundColor: "#01B26E",
  },
  btnText: {
    fontSize: 16,
    fontWeight: "500",
  },
  selectedText: {
    color: "#fff",
  },
  confirmBtn: {
    width: "90%",
    height: 50,
    backgroundColor: "#fff",
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  confirmText: {
    color: "#01B26E",
    fontSize: 18,
    fontWeight: "bold",
  },
})
