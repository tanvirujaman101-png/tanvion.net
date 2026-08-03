import { View, Text, StyleSheet } from 'react-native';

/**
 * Tanvion.net — Mobile App Home Tab
 *
 * In Phase 09 this will be replaced with the full field engineer
 * dashboard including job list, map, and quick actions.
 */
export default function HomeTab() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tanvion Field Engineer</Text>
      <Text style={styles.subtitle}>Phase 02 scaffold</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 8,
  },
});