import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cancelRequest, getRequestById } from '@/api/passengers';
import { CarpoolMap } from '@/components/carpool-map';
import { MapMarker, MapPolyline } from '@/components/carpool-map.types';
import { StatusBadge } from '@/components/status-badge';
import { getApiErrorMessage } from '@/utils/api-error';
import { formatCoord } from '@/utils/format';

export default function PassengerRequestDetailScreen() {
  const params = useLocalSearchParams<{ requestId: string }>();
  const requestId = Array.isArray(params.requestId)
    ? params.requestId[0]
    : params.requestId;
  const queryClient = useQueryClient();

  const [actionError, setActionError] = useState('');

  const {
    data: request,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['passenger-request', requestId],
    queryFn: () => getRequestById(requestId),
    enabled: Boolean(requestId),
  });

  const cancelMutation = useMutation({
    mutationFn: () => cancelRequest(requestId),
    onSuccess: () => {
      setActionError('');
      void queryClient.invalidateQueries({
        queryKey: ['passenger-request', requestId],
      });
      void queryClient.invalidateQueries({ queryKey: ['passenger-requests'] });
    },
    onError: (err) => setActionError(getApiErrorMessage(err)),
  });

  const { markers, polylines } = useMemo<{
    markers: MapMarker[];
    polylines: MapPolyline[];
  }>(() => {
    if (!request) return { markers: [], polylines: [] };

    const mapMarkers: MapMarker[] = [
      {
        id: 'pickup',
        latitude: request.pickupLatitude,
        longitude: request.pickupLongitude,
        label: 'B · Your Pickup',
        color: '#16A34A',
      },
      {
        id: 'destination',
        latitude: request.destinationLatitude,
        longitude: request.destinationLongitude,
        label: 'C · Your Destination',
        color: '#F59E0B',
      },
    ];

    const mapLines: MapPolyline[] = [];

    if (request.driverTrip) {
      const trip = request.driverTrip;
      mapMarkers.push(
        {
          id: 'driver-start',
          latitude: trip.startLatitude,
          longitude: trip.startLongitude,
          label: 'A · Driver Start',
          color: '#2563EB',
        },
        {
          id: 'driver-dest',
          latitude: trip.destinationLatitude,
          longitude: trip.destinationLongitude,
          label: 'D · Driver Destination',
          color: '#DC2626',
        },
      );

      if (trip.routeGeometry && trip.routeGeometry.length > 0) {
        mapLines.push({
          id: 'combined-route',
          coordinates: trip.routeGeometry,
          color: '#2563EB',
          width: 5,
        });
      }
    }

    return { markers: mapMarkers, polylines: mapLines };
  }, [request]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !request) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.errorText}>
            {error ? getApiErrorMessage(error) : 'Request not found'}
          </Text>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => {
              if (error) {
                void refetch();
              } else {
                router.back();
              }
            }}
          >
            <Text style={styles.secondaryButtonText}>
              {error ? 'Retry' : 'Go Back'}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backLink}>← Back to Requests</Text>
          </Pressable>
          <StatusBadge status={request.status} />
        </View>

        <Text style={styles.title}>Ride Request</Text>

        <CarpoolMap markers={markers} polylines={polylines} height={280} />

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Trip Coordinates</Text>
          <Text style={styles.coordLine}>
            B (Pickup):{' '}
            {formatCoord({
              latitude: request.pickupLatitude,
              longitude: request.pickupLongitude,
            })}
          </Text>
          <Text style={styles.coordLine}>
            C (Destination):{' '}
            {formatCoord({
              latitude: request.destinationLatitude,
              longitude: request.destinationLongitude,
            })}
          </Text>
        </View>

        {request.driverTrip ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Matched Driver</Text>
            <Text style={styles.driverName}>
              {request.driverTrip.driver?.name ?? 'Driver'}
            </Text>
            <Text style={styles.helperText}>
              {request.status === 'MATCHED'
                ? 'Your driver has accepted your request. Waiting for trip start.'
                : request.status === 'IN_PROGRESS'
                  ? 'Your trip is currently in progress.'
                  : 'Your trip has been completed.'}
            </Text>
          </View>
        ) : request.status === 'AVAILABLE' ? (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Waiting for a Driver</Text>
            <Text style={styles.helperText}>
              Drivers heading along your route will see your request ranked by
              detour time and distance.
            </Text>
          </View>
        ) : null}

        {actionError !== '' && (
          <Text style={styles.errorText}>{actionError}</Text>
        )}

        {request.status === 'AVAILABLE' && (
          <Pressable
            style={[
              styles.dangerButton,
              cancelMutation.isPending && styles.disabledButton,
            ]}
            disabled={cancelMutation.isPending}
            onPress={() => cancelMutation.mutate()}
          >
            {cancelMutation.isPending ? (
              <ActivityIndicator color="#DC2626" />
            ) : (
              <Text style={styles.dangerButtonText}>Cancel Request</Text>
            )}
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  container: {
    padding: 20,
    gap: 14,
    paddingBottom: 36,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backLink: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    gap: 8,
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
  driverName: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
  coordLine: {
    color: '#475569',
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
  helperText: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 20,
  },
  dangerButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  dangerButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 10,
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
  disabledButton: {
    opacity: 0.6,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
    textAlign: 'center',
  },
});
