import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ScrollView } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

function Courses() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* TOP SECTION */}
                <View style={styles.container}>
                    <Text style={styles.heading}>ABOUT THE TRAINING PROGRAMME</Text>

                    <Text style={styles.description}>
                        The human race has endured numerous crises not owing to its physical
                        robustness but by its mental fortitude, ingenuity, and resilience.
                        Mental well-being assumes heightened importance in the wake of the
                        most recent crisis. Our ability to surmount challenges and adapt to
                        change will determine future success. Concurrently, the shipping
                        industry is confronting its own set of challenges. The unprecedented
                        hardships faced by seafarers, coupled with the formidable task
                        entrusted to shore-based managers, have precipitated a marked increase
                        in mental health among seafarers. Notably, these issues directly
                        impact the safe conduct of vessel operations and are primarily
                        attributable to the circumstances stemming from the ongoing COVID-19
                        crisis.
                    </Text>

                    <Image
                        source={require("../../assets/Dashboard/Sesmart.jpg")}
                        style={styles.courseImage}
                    />
                </View>
                <View style={styles.sectionWrapper}>
                    <Text style={styles.sectionHeading}>WHO SHOULD TAKE THIS COURSE?</Text>
                </View>
                <View style={styles.pointsWrapper}>
                    <Text style={styles.point}>• Seafarers aiming to improve their own mental health.</Text>
                    <Text style={styles.point}>• Those interested in understanding the connection between mind, body, and behavior.</Text>
                    <Text style={styles.point}>• Individuals looking to enhance their social and emotional intelligence.</Text>

                    <Text style={styles.finalNote}>
                        By the end of this course, seafarers will understand the critical
                        aspects of mental, behavioral, and physical health and gain practical
                        tools to manage stress, foster relationships, and lead a healthier,
                        more balanced life.
                    </Text>
                </View>
                <View style={styles.buttonWrapper}>
                    <TouchableOpacity style={styles.viewButton} onPress={() => router.push("/(aiFeed)/Video")}>
                        <Text style={styles.viewButtonText}>View Course</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

export default Courses;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 30,
        alignItems: "center",
    },

    heading: {
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 14,
        textAlign: "center",
        color: "#1E293B",
    },

    description: {
        fontSize: 16,
        lineHeight: 24,
        textAlign: "justify",
        width: "100%",
        color: "#333",
        fontWeight: "400",
    },

    courseImage: {
        marginTop: 20,
        width: width * 0.85,
        height: width * 0.50,
        borderRadius: 16,
        backgroundColor: "#fff",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 8,
    },

    sectionWrapper: {
        paddingHorizontal: 20,
        marginTop: 20,
    },

    sectionHeading: {
        fontSize: 24,
        fontWeight: "700",
        color: "#0F172A",
    },

    pointsWrapper: {
        marginTop: 12,
        paddingHorizontal: 20,
    },

    point: {
        fontSize: 16,
        lineHeight: 24,
        color: "#334155",
        marginBottom: 10,
    },

    finalNote: {
        fontSize: 16,
        lineHeight: 24,
        marginTop: 10,
        color: "#1E293B",
        fontWeight: "500",
    },
    buttonWrapper: {
        marginTop: 30,
        width: "100%",
        alignItems: "center",
        marginBottom: 40,
    },

    viewButton: {
        backgroundColor: "#F97316",
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 30,

        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
    },

    viewButtonText: {
        fontSize: 18,
        fontWeight: "600",
        color: "white",
        textAlign: "center",
    },
});
