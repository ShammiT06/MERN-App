import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeContext } from "../lib/ThemeContext";

const { width, height } = Dimensions.get("window");

export default function Index() {
  const { t } = useTranslation();
  const [userName, setUserName] = useState("");
  const [score, setScore] = useState(0);
  const [dates, setDates] = useState([]);
  const { theme, mode } = useContext(ThemeContext);
  const router = useRouter();

  const generateDates = () => {
    const today = new Date();
    const arr = [];

    const prev = new Date();
    prev.setDate(today.getDate() - 1);
    arr.push({
      day: prev.getDate(),
      month: prev.toLocaleString("en-US", { month: "short" }),
      type: "previous",
    });

    arr.push({
      day: today.getDate(),
      month: today.toLocaleString("en-US", { month: "short" }),
      type: "today",
    });

    for (let i = 1; i <= 6; i++) {
      const date = new Date();
      date.setDate(today.getDate() + i);

      arr.push({
        day: date.getDate(),
        month: date.toLocaleString("en-US", { month: "short" }),
        type: "future",
      });
    }

    setDates(arr);
  };

  useEffect(() => {
    generateDates();

    const fetchData = async () => {
      try {
        setUserName("Loading...");
        const userValue = await AsyncStorage.getItem("userId");

        const res = await axios.get(
          `https://calmness-app-full-stack.onrender.com/api/getJournal/${userValue}`
        );

        if (Array.isArray(res.data) && res.data.length > 0) {
          setUserName(res.data[0].UserId.firstName);
          setScore(res.data[0].score);
        } else if (res.data.emotionData) {
          setUserName(res.data.emotionData.userId.firstName);
          setScore(res.data.emotionData.score);
        } else {
          setUserName("Unknown");
          setScore(0);
        }
      } catch (err) {
        console.log("Error:", err);
        setUserName("Error");
        setScore(0);
      }
    };

    fetchData();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient
        colors={
          mode === "light" ? ["#FFF6EB", "#FFF6EB"] : ["#0f172a", "#1e293b"]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.container}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {/* TOP CARD */}
          <View style={[styles.hero, { backgroundColor: theme.card }]}>
            <View style={styles.heroHead}>
              <Text style={[styles.greeting, { color: theme.text }]}>
                {t("hello")}
              </Text>
              <Text style={[styles.name, { color: theme.text }]}>
                {userName}
              </Text>
            </View>

            <View style={styles.heroScore}>
              <Text style={[styles.scores, { color: "#F97316" }]}>
                {score}
              </Text>
              <Text style={[styles.healthTxt, { color: theme.text }]}>
                {t("mental_score")}
              </Text>
            </View>
          </View>

          {/* CALENDAR */}
          <View style={styles.calnder}>
            <FlatList
              data={dates}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={{ width: 16 }} />}
              contentContainerStyle={{ paddingHorizontal: 10 }}
              renderItem={({ item }) => {
                let bg = theme.card;
                let textColor = theme.text;
                let borderColor = "transparent";

                if (item.type === "today") {
                  bg = "#FB9F60";
                  textColor = "#fff";
                }

                if (item.type === "previous") {
                  borderColor = "#F97316";
                }

                return (
                  <View
                    style={[
                      styles.months,
                      {
                        backgroundColor: bg,
                        borderColor: borderColor,
                      },
                    ]}
                  >
                    <Text style={[styles.day, { color: textColor }]}>
                      {item.day}
                    </Text>
                    <Text style={[styles.monTxt, { color: textColor }]}>
                      {item.month}
                    </Text>
                  </View>
                );
              }}
            />
          </View>

          {/* MAIN CONTENT */}
          <View
            style={[
              styles.main,
              {
                backgroundColor: theme.card,
                borderTopLeftRadius: 50,
                borderTopRightRadius: 50,
              },
            ]}
          >
            {/* AI FEED */}
            <View style={styles.aiFeed}>
              <View
                style={[
                  styles.aiBox,
                  {
                    backgroundColor:
                      mode === "dark" ? theme.inputBackground : "#E7C2FF",
                  },
                ]}
              >
                <View style={styles.sparkles}>
                  <Ionicons name="sparkles-outline" size={20} color="#FFC016" />
                </View>

                <Text style={[styles.TxtHeading, { color: theme.text }]}>
                  {t("type_thoughts")}
                </Text>

                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => router.push("/(aiFeed)/Chat")}
                >
                  <Text style={styles.btnText}>{t("chat")}</Text>
                </TouchableOpacity>
              </View>

              <View
                style={[
                  styles.aiBox,
                  {
                    backgroundColor:
                      mode === "dark" ? theme.inputBackground : "#CCF8AB",
                  },
                ]}
              >
                <View style={styles.sparkles}>
                  <Ionicons name="headset-outline" size={20} color="#FFC016" />
                </View>

                <Text style={[styles.TxtHeading, { color: theme.text }]}>
                  {t("speak_mind")}
                </Text>

                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => router.push("/(aiFeed)/Speak")}
                >
                  <Text style={styles.btnText}>{t("speak")}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* ACTIVITIES */}
            <Text style={[styles.activity, { color: theme.text }]}>
              {t("activities")}
            </Text>

            <View style={styles.actContianer}>
              <TouchableOpacity
                style={[styles.medContainer, { backgroundColor: theme.card }]}
                onPress={() => router.push("/(relax)/Med")}
              >
                <Image
                  source={require("../../assets/Dashboard/Meditate.png")}
                  style={styles.medImage}
                />
                <Text style={[styles.ActTxt, { color: theme.topic }]}>
                  {t("meditation")}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.medContainer, { backgroundColor: theme.card }]}
                onPress={() => router.push("/(relax)/Breath")}
              >
                <Image
                  source={require("../../assets/Dashboard/Breathing.png")}
                  style={styles.medImage}
                />
                <Text style={[styles.ActTxt, { color: theme.topic }]}>
                  {t("breathing")}
                </Text>
              </TouchableOpacity>
            </View>

            {/* COURSE SECTION */}
            <Text style={[styles.actCourse, { color: theme.text }]}>
              Course
            </Text>

            <TouchableOpacity
              style={{ width: "100%", alignItems: "center" }}
              onPress={() => router.push("/(aiFeed)/Courses")}
            >
              <View style={styles.imgCont}>
                <Image
                  source={require("../../assets/Dashboard/Sesmart.jpg")}
                  style={{ width: 250, height: 200, borderRadius: 12 }}
                />

                <Text style={styles.courseTitle}>
                  Navigating the Storm Within Strength at Sea
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  scrollContainer: { alignItems: "center", paddingBottom: 50 },

  imgCont: {
    marginTop: 30,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
    width: 280,
    alignItems: "center",
  },

  courseTitle: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#333",
  },

  hero: {
    width: width * 0.9,
    height: height * 0.14,
    marginTop: height * 0.08,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heroHead: { padding: 10 },
  heroScore: { padding: 10 },

  greeting: { fontSize: width * 0.05, lineHeight: 45 },
  name: { fontSize: width * 0.055 },

  scores: { fontSize: width * 0.09, fontWeight: "bold", textAlign: "center" },
  healthTxt: { fontSize: width * 0.04 },

  calnder: { marginTop: 20, width: "100%" },

  months: {
    width: width * 0.17,
    height: width * 0.17,
    borderRadius: 100,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
  },

  day: { fontSize: width * 0.05 },
  monTxt: { fontSize: width * 0.035 },

  main: {
    marginTop: 25,
    width: width * 0.99,
    minHeight: height,
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.03,
  },

  aiFeed: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },

  aiBox: {
    flex: 1,
    borderRadius: 20,
    padding: 15,
    justifyContent: "space-between",
    marginHorizontal: 5,
  },

  sparkles: {
    backgroundColor: "#fff",
    width: 50,
    padding: 10,
    borderRadius: 100,
    alignItems: "center",
  },

  TxtHeading: {
    fontFamily: "InterLight",
    fontSize: width * 0.04,
    marginTop: 18,
  },

  btn: {
    width: width * 0.35,
    height: 48,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "center",
    marginTop: 10,
  },

  btnText: {
    textAlign: "center",
    fontSize: width * 0.05,
  },

  activity: {
    fontSize: width * 0.05,
    marginTop: 20,
    fontFamily: "One",
  },

  actContianer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 8,
  },

  medContainer: {
    width: width * 0.43,
    height: height * 0.25,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    elevation: 6,
    backgroundColor: "#fff",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 4.5,
  },

  medImage: {
    width: width * 0.33,
    height: width * 0.33,
    backgroundColor: "#FFE4C9",
    borderRadius: (width * 0.33) / 2,
    resizeMode: "contain",
  },

  ActTxt: {
    fontSize: 14,
    marginTop: 20,
    fontFamily: "Inter",
    fontWeight: "600",
    color: "#FB9F60",
  },

  actCourse: {
    marginTop: 20,
    fontSize: 24,
    fontFamily: "Onest",
  },
});
