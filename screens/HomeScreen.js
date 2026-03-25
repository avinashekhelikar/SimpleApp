import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { programs } from '../data/programs';
import ProgramCard from '../components/ProgramCard';

const HomeScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <ProgramCard
      item={item}
      onPress={() => navigation.navigate('Details', { program: item })}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={programs}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },
});
