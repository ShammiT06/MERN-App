import { Ionicons } from "@expo/vector-icons";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../lib/ThemeContext";
import { useTranslation } from "react-i18next";

// Speech
import * as Speech from "expo-speech";

export default function Chat() {
  const { t } = useTranslation();
  const { theme } = useContext(ThemeContext);

  const [messages, setMessages] = useState([
    { role: "bot", text: "Hey there 👋 How are you feeling today?" },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [typing, setTyping] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  // speaking ONLY controls GIF now

  const scrollViewRef = useRef();

  // Remove emojis before speaking
  const removeEmojis = (text) => {
    return text.replace(
      /([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDD00-\uDDFF])/g,
      ""
    );
  };

  // Pick best male voice
  const getMaleVoice = async () => {
    const voices = await Speech.getAvailableVoicesAsync();
    const male =
      voices.find(v => v.name.toLowerCase().includes("male")) ||
      voices.find(v => v.name.toLowerCase().includes("barry")) ||
      voices.find(v => v.identifier?.toLowerCase().includes("male"));

    return male?.identifier;
  };

  // Typewriter effect
  const typeMessage = (fullText) => {
    setTyping(true);

    let index = 0;

    const interval = setInterval(() => {
      index++;

      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1].text = fullText.substring(0, index);
        return updated;
      });

      if (index === fullText.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 30);
  };

  // Send message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    setLoading(true);

    // Show thinking text (no gif)
    setMessages((prev) => [
      ...prev,
      { role: "bot", text: "Thinking..." },
    ]);

    try {
      const response = await fetch(
        "https://calmness-app-full-stack.onrender.com/api/airesponse",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMessage.text }),
        }
      );

      const data = await response.json();
      const fullText = data?.reply ?? "No response from AI 😅";

      // Replace thinking bubble with empty text for typing
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: "bot", text: "" };
        return updated;
      });

      // Voice → Start
      const speakText = removeEmojis(fullText);
      const maleVoice = await getMaleVoice();

      Speech.stop();

      Speech.speak(speakText, {
        pitch: 1.0,
        rate: 0.95,
        voice: maleVoice,
        onStart: () => {
          setSpeaking(true); // GIF STARTS HERE
        },
        onDone: () => {
          setSpeaking(false); // GIF STOPS HERE
        },
      });

      // Start typing animation
      typeMessage(fullText);

    } catch (error) {
      console.log("AI ERROR:", error);

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "AI Error 😔" },
      ]);

      Speech.stop();
      Speech.speak("AI Error happened.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages, typing, speaking]);

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* HEADER */}
        <View style={[styles.header]}>
          <Ionicons name="happy-outline" size={26} color={theme.primary} />
          <Text style={[styles.headerText, { color: theme.primary }]}>
            Calmness App
          </Text>
        </View>

        {/* TOP GIF / IMAGE */}
        <View style={styles.topSection}>
          {speaking ? (
            <Image
              source={require("../../assets/bot/kale.gif")}
              style={styles.topAnimation}
            />
          ) : (
            <Image
              source={require("../../assets/bot/kalePoster.png")}
              style={styles.topAnimation}
            />
          )}
        </View>

        {/* CHAT */}
        <View style={styles.chatWrapper}>
          <ScrollView
            ref={scrollViewRef}
            contentContainerStyle={{ padding: 16 }}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((m, i) => (
              <View
                key={i}
                style={[
                  styles.messageRow,
                  m.role === "user" ? styles.userRow : styles.botRow,
                ]}
              >
                {m.role === "bot" && (
                  <Image
                    source={require("../../assets/bot/bot.png")}
                    style={styles.avatar}
                  />
                )}

                <View
                  style={[
                    m.role === "user"
                      ? [styles.userMessage, { backgroundColor: theme.primary }]
                      : [styles.botMessage, { backgroundColor: theme.card }],
                  ]}
                >
                  <Text
                    style={
                      m.role === "user"
                        ? { color: "#fff" }
                        : { color: theme.text }
                    }
                  >
                    {m.text}
                  </Text>
                </View>

                {m.role === "user" && (
                  <Ionicons
                    name="person-circle-outline"
                    size={34}
                    color={theme.primary}
                    style={{ marginLeft: 8 }}
                  />
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* INPUT */}
        <View
          style={[
            styles.inputContainer,
            { backgroundColor: theme.card, borderColor: "#ddd" },
          ]}
        >
          <View
            style={[
              styles.inputBox,
              { backgroundColor: theme.inputBackground },
            ]}
          >
            <TextInput
              placeholder="Ask anything..."
              style={[
                styles.input,
                {
                  color: theme.text,
                  outlineWidth: 0,
                  outlineColor: "transparent",
                  borderWidth: 0,
                },
              ]}
              placeholderTextColor="#888"
              multiline
              value={input}
              onChangeText={setInput}
            />

            <TouchableOpacity
              style={[styles.sendButton, { backgroundColor: theme.primary }]}
              onPress={sendMessage}
            >
              <Ionicons name="arrow-up" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  headerText: { fontSize: 18, fontWeight: "600", marginLeft: 8 },

  topSection: {
    height: 280,
    justifyContent: "center",
    alignItems: "center",
  },

  topAnimation: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },

  chatWrapper: { flex: 1 },

  messageRow: {
    flexDirection: "row",
    marginVertical: 6,
    alignItems: "flex-end",
  },

  userRow: { justifyContent: "flex-end" },
  botRow: { justifyContent: "flex-start" },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
  },

  botMessage: {
    padding: 12,
    borderRadius: 16,
    maxWidth: "75%",
  },

  userMessage: {
    padding: 12,
    borderRadius: 16,
    maxWidth: "75%",
  },

  inputContainer: {
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderTopWidth: 0.5,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },

  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
    outlineStyle: "none",
  },

  sendButton: {
    padding: 10,
    borderRadius: 20,
  },
});
