import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import React from 'react';
import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ChatItem = {
  id: string;
  name: string;
  lastMessage: string;
  avatar: any;
};

const SAMPLE_CHATS: ChatItem[] = [
  {
    id: '1',
    name: 'Alice',
    lastMessage: 'See you at 6?',
    avatar: require('../../assets/images/adam.png'),
  },
  {
    id: '2',
    name: 'Bob',
    lastMessage: "Don't forget the slides",
    avatar: require('../../assets/images/adamC.png'),
  },
  {
    id: '3',
    name: 'Charlie',
    lastMessage: 'Brunch this weekend?',
    avatar: require('../../assets/images/peta.png'),
  },
  {
    id: '4',
    name: 'Dana',
    lastMessage: 'Uber or metro?',
    avatar: require('../../assets/images/adam.png'),
  },
  {
    id: '5',
    name: 'Eve',
    lastMessage: 'Sent the doc ✅',
    avatar: require('../../assets/images/adamC.png'),
  },
  {
    id: '6',
    name: 'Frank',
    lastMessage: 'Game night on Friday?',
    avatar: require('../../assets/images/peta.png'),
  },
  {
    id: '7',
    name: 'Grace',
    lastMessage: 'On my way!',
    avatar: require('../../assets/images/adam.png'),
  },
  {
    id: '8',
    name: 'Heidi',
    lastMessage: 'This cafe is amazing ☕️',
    avatar: require('../../assets/images/adamC.png'),
  },
  {
    id: '9',
    name: 'Ivan',
    lastMessage: 'Let’s sync tomorrow morning',
    avatar: require('../../assets/images/peta.png'),
  },
  {
    id: '10',
    name: 'Judy',
    lastMessage: 'Happy birthday! 🎉',
    avatar: require('../../assets/images/adam.png'),
  },
];

export default function ChatsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      style={[
        styles.container,
        { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 },
      ]}
    >
      <ThemedText type="title" style={styles.title}>Chats</ThemedText>
      <FlatList
        data={SAMPLE_CHATS}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} activeOpacity={0.7}>
            <Image source={item.avatar} style={styles.avatar} />
            <View style={styles.textContainer}>
              <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
              <ThemedText numberOfLines={1} style={styles.subtext}>
                {item.lastMessage}
              </ThemedText>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingTop: 4 }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  subtext: {
    opacity: 0.7,
    marginTop: 2,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#e0e0e0',
  },
}); 