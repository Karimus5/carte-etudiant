import { Image, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.titleContainer}>
          <Text style={styles.appTitle}>Student Card App</Text>
          <Text style={styles.schoolName}>EMSI CENTRE</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.label}>
          Nom : <Text style={styles.value}>MEKOUAR</Text>
        </Text>
        <Text style={styles.label}>
          Prénom : <Text style={styles.value}>KARIM</Text>
        </Text>
        <Text style={styles.label}>
          Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },

  logo: {
    width: 120,
    height: 120,
    marginRight: 15,
  },

  titleContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },

  appTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },

  schoolName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f5ba7',
    marginTop: 4,
  },

  info: {
    alignItems: 'center',
    gap: 8,
  },

  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },

  value: {
    fontSize: 16,
    color: '#0f5ba7',
    fontWeight: 'bold',
  },
});
