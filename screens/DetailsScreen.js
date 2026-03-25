import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DetailsScreen = ({ route }) => {
  const { program } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.university}>{program.university}</Text>

        <Text style={styles.country}>{program.country}</Text>

        <Text style={styles.description}>{program.description}</Text>
      </View>
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
    padding: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,

    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  university: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
    color: '#222',
  },

  country: {
    fontSize: 16,
    color: '#3b5bdb',
    marginBottom: 15,
  },

  description: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
  },
});
