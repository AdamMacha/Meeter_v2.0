import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type UserProfile = {
  fullName: string;
  username: string;
  email?: string;
  location?: string;
  bio?: string;
  avatarLocalPath?: any;
};

const USER: UserProfile = {
  fullName: 'John Doe',
  username: 'johndoe',
  email: 'john.doe@example.com',
  location: 'San Francisco, CA',
  bio: 'Product designer. Coffee enthusiast. Weekend hiker.',
  avatarLocalPath: require('../../assets/images/adam.png'),
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ThemedView
      style={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 16 },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.avatarWrap}>
          <Image source={USER.avatarLocalPath} style={styles.avatar} />
        </View>
        <ThemedText type="title" style={styles.name}>
          {USER.fullName}
        </ThemedText>
        <View style={styles.usernamePill}>
          <ThemedText style={styles.username}>@{USER.username}</ThemedText>
        </View>
      </View>

      <View style={styles.infoCard}>
        {!!USER.bio && (
          <ThemedText style={styles.bio}>{USER.bio}</ThemedText>
        )}
        <View style={styles.divider} />
        {!!USER.email && (
          <ThemedText style={styles.meta}>📧 {USER.email}</ThemedText>
        )}
        {!!USER.location && (
          <ThemedText style={styles.meta}>📍 {USER.location}</ThemedText>
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarWrap: {
    width: 106,
    height: 106,
    borderRadius: 53,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(127,127,127,0.12)',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    marginBottom: 12,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  name: {
    textAlign: 'center',
  },
  usernamePill: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(127,127,127,0.14)',
  },
  username: {
    opacity: 0.8,
  },
  infoCard: {
    gap: 10,
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(127,127,127,0.18)',
    backgroundColor: 'rgba(127,127,127,0.08)',
  },
  bio: {
    lineHeight: 20,
  },
  meta: {
    opacity: 0.8,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(127,127,127,0.18)',
    marginVertical: 4,
  },
});