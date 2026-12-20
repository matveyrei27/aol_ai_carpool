import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getMyRequests } from '@/api/passengers';
import { StatusBadge } from '@/components/status-badge';
import { PassengerRequest } from '@/types/trips';
import { getApiErrorMessage } from '@/utils/api-error';
import { formatCoord } from '@/utils/format';

export default function PassengerDashboardScreen() {
  const {
    data: requests = [],
    isLoading,
    isRefetching,
    error,
    refetch,
  } = useQuery({
    queryKey: ['passenger-requests'],
    queryFn: getMyRequests,
  });

  const renderRequest = ({ item }: { item: PassengerRequest }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/(main)/passenger/${item.id}`)}
    >
      <View style={styles.cardTop}>
        <StatusBadge status={item.status} />
      </View>

      <View style={styles.coordBlock}>
        <Text style={styles.coordLabel}>Pickup (B)</Text>
        <Text style={styles.coordValue}>
          {formatCoord({
            latitude: item.pickupLatitude,
            longitude: item.pickupLongitude,
          })}
        </Text>
      </View>

      <View style={styles.coordBlock}>
        <Text style={styles.coordLabel}>Destination (C)</Text>
        <Text style={styles.coordValue}>
          {formatCoord({
            latitude: item.destinationLatitude,
            longitude: item.destinationLongitude,
          })}
        </Text>
      </View>

      {item.driverTrip && (
        <View style={styles.matchedRow}>
          <Text style={styles.matchedText}>
            Driver:{' '}
            <Text style={styles.matchedName}>
              {item.driverTrip.driver?.name ?? 'Matched driver'}
            </Text>
          </Text>
        </View>
      )}
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Pressable onPress={() => router.replace('/(main)/home')}>
              <Text style={styles.backLink}>← Switch Role</Text>
            </Pressable>
            <Text style={styles.title}>My Requests</Text>
          </View>

          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push('/(main)/passenger/create')}
          >
            <Text style={styles.primaryButtonText}>+ Request Ride</Text>
          </Pressable>
        </View>

        {isLoading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563EB" />
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.errorText}>{getApiErrorMessage(error)}</Text>
            <Pressable style={styles.secondaryButton} onPress={() => refetch()}>
              <Text style={styles.secondaryButtonText}>Retry</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={requests}
            keyExtractor={(item) => item.id}
            renderItem={renderRequest}
            contentContainerStyle={
              requests.length === 0 ? styles.emptyContainer : styles.listContent
            }
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={() => {
                  void refetch();
                }}
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyTitle}>No ride requests yet</Text>
                <Text style={styles.emptySubtitle}>
                  Post your pickup and destination so nearby drivers can pick
                  you up.
                </Text>
                <Pressable
                  style={styles.primaryButton}
                  onPress={() => router.push('/(main)/passenger/create')}
                >
                  <Text style={styles.primaryButtonText}>
                    Create First Request
                  </Text>
                </Pressable>
              </View>
            }
          />
        )}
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
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  backLink: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  secondaryButtonText: {
    color: '#0F172A',
    fontWeight: '600',
  },
  listContent: {
    gap: 12,
    paddingBottom: 24,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
    textAlign: 'center',
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
  },
  emptySubtitle: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coordBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coordLabel: {
    color: '#64748B',
    fontSize: 13,
  },
  coordValue: {
    color: '#0F172A',
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
  matchedRow: {
    marginTop: 4,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  matchedText: {
    color: '#64748B',
    fontSize: 13,
  },
  matchedName: {
    color: '#0F172A',
    fontWeight: '700',
  },
});
