import React, { useRef } from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Video } from "expo-av";

const { width } = Dimensions.get("window");

function VideoScreen() {
  const videoRef = useRef(null);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* PAGE HEADING */}
          <Text style={styles.mainHeading}>LEARNING OBJECTIVE</Text>

          {/* SECTION 1 */}
          <Text style={styles.subheading}>WHAT IS LONELINESS?</Text>
          <Text style={styles.description}>
            Loneliness is the subjective experience of feeling socially or emotionally isolated,
            even when surrounded by others. For seafarers, it stems from prolonged separation
            from family, limited social interaction onboard, and the unique maritime environment.
            The Seafarers Happiness Index reports that 52% of seafarers experience loneliness,
            which can undermine mental health and job performance.
          </Text>

          {/* SECTION 2 */}
          <Text style={styles.subheading}>CAUSES OF LONELINESS</Text>
          <Text style={styles.description}>
            Loneliness among seafarers arises from several maritime-specific factors. Extended
            voyages disconnect them from family, limited social opportunities, cultural barriers,
            confined ship spaces, and unreliable communication—all intensify isolation.
          </Text>

          <Text style={styles.description}>
            Research from International Maritime Health highlights that these issues worsened during
            the COVID-19 pandemic, due to restricted shore leave and extended contracts.
          </Text>

          {/* SECTION 3 */}
          <Text style={styles.subheading}>IMPACTS OF LONELINESS</Text>

          <Text style={styles.bold}>Mental Health Impacts:</Text>
          <Text style={styles.description}>
            • Increased risk of anxiety and depression  
            • Burnout and emotional exhaustion  
            • In severe cases, suicidal thoughts  
          </Text>

          <Text style={styles.assess}>
            ASSESS YOURSELF:  
            {"\n"}How might loneliness-related anxiety impact your job satisfaction?
          </Text>

          <Text style={styles.bold}>Physical Health Impacts:</Text>
          <Text style={styles.description}>
            • Sleep problems  
            • Weakened immunity  
            • Headaches, fatigue (somatization)  
          </Text>

          <Text style={styles.assess}>
            ASSESS YOURSELF:  
            {"\n"}How might loneliness-related sleep issues affect your tasks?
          </Text>

          <Text style={styles.bold}>Operational and Social Impacts:</Text>
          <Text style={styles.description}>
            • Reduced focus → critical task errors  
            • Crew conflicts due to irritability  
            • Poor teamwork and low morale  
          </Text>

          <Text style={styles.assess}>
            ASSESS YOURSELF:  
            {"\n"}How might loneliness-related focus issues or conflicts affect your role?
          </Text>

          {/* INTRO BEFORE VIDEO */}
          <Text style={styles.introVideo}>
            To deepen your understanding, watch this conversation between our Course Navigator 
            and Mr. Mark, a seasoned seafarer.{"\n\n"}
            Let’s begin the video.
          </Text>

          {/* VIDEO PLAYER */}
          <Video
            ref={videoRef}
            source={require("../../assets/Dashboard/video.mp4")}
            style={styles.video}
            useNativeControls
            resizeMode="contain"
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default VideoScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  mainHeading: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111",
    marginTop: 20,
    marginBottom: 20,
  },

  subheading: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginTop: 20,
    marginBottom: 8,
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#334155",
    textAlign: "justify",
    marginBottom: 10,
  },

  bold: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 15,
  },

  assess: {
    fontSize: 16,
    fontWeight: "600",
    color: "#B45309",
    marginTop: 8,
    marginBottom: 10,
  },

  introVideo: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 20,
    color: "#1F2937",
  },

  video: {
    marginTop: 20,
    width: width * 0.9,
    height: 250,
    backgroundColor: "black",
    borderRadius: 12,
    alignSelf: "center",
  },
});
