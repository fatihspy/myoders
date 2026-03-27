import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    backgroundColor: "#ffffff",
    padding: 60,
    fontFamily: "Helvetica",
  },
  outerBorder: {
    border: "1 solid #e5e7eb",
    borderRadius: 8,
    padding: 48,
    flex: 1,
  },
  innerBorder: {
    border: "1 solid #d1fae5",
    borderRadius: 6,
    padding: 36,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 4,
    textAlign: "center",
  },
  logoAlt: {
    color: "#1D9E75",
  },
  subtitle: {
    fontSize: 10,
    color: "#6b7280",
    marginBottom: 32,
    textAlign: "center",
    letterSpacing: 1,
  },
  label: {
    fontSize: 9,
    color: "#9ca3af",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 12,
    textAlign: "center",
  },
  studentName: {
    fontSize: 30,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 12,
    textAlign: "center",
  },
  bodyText: {
    fontSize: 11,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 1.6,
    marginBottom: 8,
  },
  courseName: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: "#0F6E56",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 4,
  },
  institution: {
    fontSize: 10,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 28,
  },
  divider: {
    width: 60,
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 24,
    alignSelf: "center",
  },
  date: {
    fontSize: 10,
    color: "#9ca3af",
    textAlign: "center",
    marginBottom: 32,
  },
  signaturesRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 8,
  },
  sigBlock: {
    alignItems: "center",
    width: "45%",
  },
  sigLine: {
    width: "100%",
    height: 1,
    backgroundColor: "#d1d5db",
    marginBottom: 6,
  },
  sigName: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
    textAlign: "center",
    marginBottom: 2,
  },
  sigRole: {
    fontSize: 9,
    color: "#9ca3af",
    textAlign: "center",
  },
  seal: {
    width: 56,
    height: 56,
    borderRadius: 28,
    border: "2 solid #1D9E75",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 24,
  },
  sealText: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#0F6E56",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});

interface Props {
  ogrenciAdi: string;
  kursAdi: string;
  ogretmenAdi: string;
  tarih: string;
}

export default function SertifikaPDF({ ogrenciAdi, kursAdi, ogretmenAdi, tarih }: Props) {
  const tarihStr = new Date(tarih).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <View style={styles.outerBorder}>
          <View style={styles.innerBorder}>
            {/* Logo */}
            <Text style={styles.logo}>
              MYO<Text style={{ color: "#1D9E75" }}>ders</Text>
            </Text>
            <Text style={styles.subtitle}>EGE MESLEK YÜKSEKOKULU</Text>

            {/* Başlık */}
            <Text style={styles.label}>Tamamlama Sertifikası</Text>

            {/* Öğrenci adı */}
            <Text style={styles.bodyText}>Bu belge, aşağıdaki kişinin</Text>
            <Text style={styles.studentName}>{ogrenciAdi}</Text>
            <Text style={styles.bodyText}>adlı dersi başarıyla tamamladığını onaylar.</Text>

            {/* Kurs adı */}
            <Text style={styles.courseName}>{kursAdi}</Text>
            <Text style={styles.institution}>Ege Üniversitesi · {ogretmenAdi}</Text>

            <View style={styles.divider} />

            <Text style={styles.date}>Tamamlanma tarihi: {tarihStr}</Text>

            {/* İmzalar */}
            <View style={styles.signaturesRow}>
              <View style={styles.sigBlock}>
                <View style={styles.sigLine} />
                <Text style={styles.sigName}>{ogretmenAdi}</Text>
                <Text style={styles.sigRole}>Ders öğretmeni</Text>
              </View>
              <View style={styles.sigBlock}>
                <View style={styles.sigLine} />
                <Text style={styles.sigName}>MYOders Platformu</Text>
                <Text style={styles.sigRole}>Onaylayan kurum</Text>
              </View>
            </View>

            {/* Mühür */}
            <View style={styles.seal}>
              <Text style={styles.sealText}>EGE</Text>
              <Text style={styles.sealText}>MYO</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}
