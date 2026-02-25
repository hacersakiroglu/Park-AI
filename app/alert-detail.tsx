import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AlertDetail() {
  const params = useLocalSearchParams();
  
  const type_en = params.type_en as string;
  const type_tr = params.type_tr as string;
  const level = params.level as string;
  const camera = params.camera as string;
  const timestamp = params.timestamp as string;
  const confidence = params.confidence as string;

  const isHigh = level === "High";

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Tespit Analizi</Text>

      <View style={styles.imageContainer}>
        <View style={styles.placeholderImage}>
           <Text style={styles.imageLabel}>YOLOv8 Live Stream</Text>
           <Text style={{fontSize: 50}}>{type_en === "Car" ? "🚗" : "🏍️"}</Text>
        </View>
        <View style={styles.boundingBox} />
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
           <View>
              <Text style={styles.title}>{type_en || "Bilinmiyor"}</Text>
              <Text style={styles.subtitle}>{type_tr || "Unknown"}</Text>
           </View>
           <View style={[styles.levelBadge, isHigh ? styles.highBadge : styles.lowBadge]}>
              <Text style={styles.levelText}>{level || "Low"} Risk</Text>
           </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.statsRow}>
            <View style={styles.statBox}>
                <Text style={styles.statLabel}>Confidence</Text>
                <Text style={styles.statValue}>%{Math.floor(Number(confidence || 0.85) * 100)}</Text>
            </View>
            <View style={styles.statBox}>
                <Text style={styles.statLabel}>Model mAP</Text>
                <Text style={styles.statValue}>0.60</Text>
            </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.label}>Kamera Kaynağı</Text>
        <Text style={styles.value}>{camera || "Ana Giriş"}</Text>

        <Text style={styles.label}>Tespit Zamanı</Text>
        <Text style={styles.value}>{timestamp || "00:00"}</Text>

        <View style={styles.infoBox}>
            <Text style={styles.infoText}>
                * Bu tespit YOLOv8 mimarisi kullanılarak otomatik olarak yapılmıştır.
            </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F2027",
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    backgroundColor: '#1e293b',
    borderRadius: 20,
    marginBottom: 20,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#38BDF8',
    position: 'relative'
  },
  placeholderImage: {
    alignItems: 'center',
  },
  imageLabel: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(239, 68, 68, 0.8)',
    color: 'white',
    fontSize: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    fontWeight: 'bold',
    zIndex: 10
  },
  boundingBox: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: '#4ADE80',
    backgroundColor: 'rgba(74, 222, 128, 0.1)'
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: 22,
    borderRadius: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  subtitle: {
    fontSize: 16,
    color: "#38BDF8",
    marginBottom: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 5
  },
  statBox: {
    alignItems: 'center'
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 4
  },
  statValue: {
    color: '#4ADE80',
    fontSize: 20,
    fontWeight: 'bold'
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 15,
  },
  label: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: "white",
    marginBottom: 5,
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  highBadge: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderWidth: 1,
    borderColor: "#EF4444"
  },
  lowBadge: {
    backgroundColor: "rgba(56, 189, 248, 0.2)",
    borderWidth: 1,
    borderColor: "#38BDF8"
  },
  levelText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12
  },
  infoBox: {
    marginTop: 20,
    padding: 10,
    backgroundColor: 'rgba(56, 189, 248, 0.05)',
    borderRadius: 8
  },
  infoText: {
    color: '#64748B',
    fontSize: 11,
    fontStyle: 'italic'
  }
});