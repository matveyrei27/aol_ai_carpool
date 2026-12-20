import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/auth-context';
import { AppRole } from '@/types/auth';

const ROLE_OPTIONS: {
  role: AppRole;
  title: string;
  description: string;
  route: '/(main)/passenger' | '/(main)/driver';
}[] = [
  {
    role: 'PASSENGER',
    title: 'Passenger',
    description: 'Request a ride and get matched with a driver going your way.',
    route: '/(main)/passenger',
  },
  {
    role: 'DRIVER',
    title: 'Driver',
    description: 'Share your trip and choose passengers with minimal detour.',
    route: '/(main)/driver',
  },
];

export default function HomeScreen() {
  const { user, activeRole, setActiveRole, logout } = useAuth();

  const handleSelectRole = (
    role: AppRole,
    route: '/(main)/passenger' | '/(main)/driver',
  ) => {
    setActiveRole(role);
    router.push(route);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>Carpool</Text>
          <Text style={styles.title}>Hi, {user?.name ?? 'there'}</Text>
          <Text style={styles.subtitle}>
            Choose what you would like to do today. You can switch anytime.
          </Text>
        </View>

        <View style={styles.options}>
          {ROLE_OPTIONS.map((option) => {
            const selected = activeRole === option.role;

            return (
              <Pressable
                key={option.role}
                style={[styles.card, selected && styles.cardSelected]}
                onPress={() => handleSelectRole(option.role, option.route)}
              >
                <View style={styles.cardHeader}>
                  <Text
                    style={[
                      styles.cardTitle,
                      selected && styles.cardTitleSelected,
                    ]}
                  >
                    {option.title}
                  </Text>
                  <Text style={styles.badge}>
                    {selected ? 'Continue →' : 'Open →'}
                  </Text>
                </View>
                <Text style={styles.cardDescription}>
                  {option.description}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutButtonText}>Sign Out</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 28,
  },
  header: {
    marginBottom: 28,
  },
  logo: {
    color: '#2563EB',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 24,
  },
  title: {
    color: '#0F172A',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 10,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 15,
    lineHeight: 22,
  },
  options: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 18,
  },
  cardSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#2563EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
  },
  cardTitleSelected: {
    color: '#2563EB',
  },
  badge: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '700',
  },
  cardDescription: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 20,
  },
  logoutButton: {
    marginTop: 28,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#DC2626',
    fontSize: 15,
    fontWeight: '600',
  },
});
