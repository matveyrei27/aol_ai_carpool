import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/auth-context';
import { AppRole } from '@/types/auth';

const ROLE_OPTIONS: {
  role: AppRole;
  title: string;
  description: string;
}[] = [
  {
    role: 'PASSENGER',
    title: 'Passenger',
    description: 'Request a ride and get matched with a driver going your way.',
  },
  {
    role: 'DRIVER',
    title: 'Driver',
    description: 'Share your trip and choose passengers with minimal detour.',
  },
];

export default function HomeScreen() {
  const { user, activeRole, setActiveRole, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>Carpool</Text>
          <Text style={styles.title}>
            Hi, {user?.name ?? 'there'}
          </Text>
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
                onPress={() => setActiveRole(option.role)}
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
                  {selected && (
                    <Text style={styles.badge}>Selected</Text>
                  )}
                </View>
                <Text style={styles.cardDescription}>
                  {option.description}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {activeRole && (
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>
              Active mode:{' '}
              <Text style={styles.statusRole}>
                {activeRole === 'DRIVER' ? 'Driver' : 'Passenger'}
              </Text>
            </Text>
          </View>
        )}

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
    fontSize: 12,
    fontWeight: '700',
  },
  cardDescription: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 20,
  },
  statusBox: {
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  statusText: {
    color: '#64748B',
    fontSize: 14,
  },
  statusRole: {
    color: '#0F172A',
    fontWeight: '700',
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