import { StatusBar } from 'expo-status-bar';
import { Linking, StyleSheet, Text, View, TouchableOpacity, ScrollView, Image } from 'react-native';

const EMAIL = 'llacuna750@gmail.com';
const PHONE = '09944540950';
const GITHUB = 'https://github.com/llacuna750';

export default function App() {
  const handleEmailPress = () => {
    Linking.openURL(`mailto:${EMAIL}`);
  };

  const handlePhonePress = () => {
    Linking.openURL(`tel:${PHONE}`);
  };

  const handleGithubPress = () => {
    Linking.openURL(GITHUB);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Gabriel Llacuna</Text>
        <Text style={styles.headerSubtitle}>Web & Mobile Developer</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Image
            source={require('./images/pangprofile.png')}
            style={styles.avatar}
          />
          <Text style={styles.name}>Gabriel Llacuna</Text>
          <Text style={styles.role}>Web Developer</Text>
          <Text style={styles.location}>Philippines</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.sectionText}>
            I create simple and clean web and mobile interfaces with a focus on usability and
            responsive design.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>

          <TouchableOpacity style={styles.linkRow} onPress={handleEmailPress}>
            <Text style={styles.linkLabel}>Email</Text>
            <Text style={styles.linkValue}>{EMAIL}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkRow} onPress={handlePhonePress}>
            <Text style={styles.linkLabel}>Phone</Text>
            <Text style={styles.linkValue}>{PHONE}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkRow} onPress={handleGithubPress}>
            <Text style={styles.linkLabel}>GitHub</Text>
            <Text style={styles.linkValue}>{GITHUB}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerSpace} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F9FAFF',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  headerSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6B7280',
  },
  content: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  linkRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  linkLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  linkValue: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
  },
  footerSpace: {
    height: 16,
  },
});
