import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";

const { width, height } = Dimensions.get("window");


const PulseGraph = ({ animatedValue }) => {
  const AnimatedPath = Animated.createAnimatedComponent(Path);


  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -150], 
  });

  // Pulse waveform (heart-rate style)
  const path =
    "M0 50 L20 50 L25 45 L30 60 L40 30 L50 70 L60 50 L70 50 L80 50 L85 45 L90 60 L100 50 L120 50 L125 45 L130 60 L140 50 L160 50 L165 45 L170 60 L180 50 L200 50 L205 45 L210 60 L220 50 L240 50 L245 45 L250 60 L260 50 L280 50 L285 45 L290 60 L300 50";

  return (
    <View style={{ overflow: "hidden" }}>
      <Animated.View style={{ transform: [{ translateX }] }}>
        <Svg height="100" width="450" viewBox="0 0 300 100">
          <Defs>
            <LinearGradient id="pulseGrad" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#6F8BFF" stopOpacity="0.9" />
              <Stop offset="1" stopColor="#B5A6FF" stopOpacity="0.6" />
            </LinearGradient>
          </Defs>
          <AnimatedPath
            d={path}
            stroke="url(#pulseGrad)"
            strokeWidth={3}
            fill="none"
          />
        </Svg>
      </Animated.View>
    </View>
  );
};

export default function Breathing() {
  const router = useRouter();
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [duration, setDuration] = useState(5 * 60);
  const [phase, setPhase] = useState("Inhale");

  const intervalRef = useRef(null);
  const animatedValue = useRef(new Animated.Value(0)).current;
  const graphPosition = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev >= duration) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return duration;
          }
          return prev + 1;
        });
      }, 1000);
      startAnimation();
    } else {
      clearInterval(intervalRef.current);
      animatedValue.stopAnimation();
      graphPosition.stopAnimation();
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const startAnimation = () => {
    // Horizontal scrolling pulse
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 6000, // slower left-right
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start(() => animatedValue.setValue(0));

    // Up/down breathing movement (slow inhale/exhale)
    Animated.loop(
      Animated.sequence([
        Animated.timing(graphPosition, {
          toValue: -20, // up (inhale)
          duration: 4000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(graphPosition, {
          toValue: 20, // down (exhale)
          duration: 4000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Toggle inhale/exhale label
    let inhale = true;
    const phaseInterval = setInterval(() => {
      if (!isRunning) {
        clearInterval(phaseInterval);
        return;
      }
      inhale = !inhale;
      setPhase(inhale ? "Inhale" : "Exhale");
    }, 4000);
  };

  const formatTime = (sec) => {
    const minutes = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (sec % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require("../../assets/Dashboard/Guided.png")}
        style={styles.backgroundImage}
        contentFit="cover"
      />
      <View style={styles.content}>
        <Ionicons
          name="arrow-back-circle-sharp"
          size={35}
          color="#fff"
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Guided Breathing</Text>
        <Text style={styles.timer}>{formatTime(seconds)}</Text>
      </View>

      <View style={styles.bottomContainer}>
        <Animated.View
          style={[styles.graphBox, { transform: [{ translateY: graphPosition }] }]}
        >
          <PulseGraph animatedValue={animatedValue} />
        </Animated.View>

        <View style={styles.durationContainer}>
          {[5, 10, 15].map((min) => (
            <TouchableOpacity
              key={min}
              onPress={() => {
                setDuration(min * 60);
                setSeconds(0);
                setIsRunning(false);
              }}
              style={[
                styles.durationBtn,
                duration === min * 60 && styles.durationSelected,
              ]}
            >
              <Text
                style={[
                  styles.durationText,
                  duration === min * 60 && { color: "#333F4F" },
                ]}
              >
                {min} min
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.startBtn}
          onPress={() => setIsRunning(!isRunning)}
        >
          <Text style={styles.startText}>
            {isRunning ? "PAUSE" : "START"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundImage: { ...StyleSheet.absoluteFillObject },
  content: { flex: 1, paddingHorizontal: 30, paddingVertical: 40 },
  title: {
    color: "#fff",
    fontSize: 28,
    marginTop: 20,
    textAlign: "center",
    fontWeight: "600",
  },
  timer: {
    color: "#fff",
    textAlign: "center",
    marginTop: 40,
    fontSize: 60,
    fontWeight: "700",
  },
  bottomContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    alignItems: "center",
    paddingTop: 20,
  },
  graphBox: {
    width: 320,
    height: 160,
    borderRadius: 30,
    backgroundColor: "#E9EEF5",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    elevation: 3,
  },
  durationContainer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 40,
  },
  durationBtn: {
    backgroundColor: "#F6F6F6",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  durationSelected: {
    backgroundColor: "#E7F0FA",
  },
  durationText: {
    fontSize: 15,
    color: "#777",
  },
  startBtn: {
    backgroundColor: "#333F4F",
    width: 300,
    height: 50,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  startText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
