import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ProgramCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        <Text style={styles.university}>{item.university}</Text>

        <View style={styles.countryContainer}>
          <Text style={styles.country}>{item.country}</Text>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default ProgramCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,

    // Android Shadow
    elevation: 4,

    // iOS Shadow
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  cardContent: {
    flexDirection: 'column',
  },

  university: {
    fontSize: 19,
    fontWeight: '600',
    color: '#222',
    marginBottom: 6,
  },

  countryContainer: {
    backgroundColor: '#eef3ff',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },

  country: {
    fontSize: 14,
    color: '#3b5bdb',
    fontWeight: '500',
  },

  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
