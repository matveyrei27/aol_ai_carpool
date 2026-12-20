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

import { cancelTrip, completeTrip, getTripById, startTrip } from '@/api/drivers';
import { acceptPassenger, getRecommendations } from '@/api/matching';
import { CarpoolMap } from '@/components/carpool-map';
import { MapMarker, MapPolyline } from '@/components/carpool-map.types';
import { StatusBadge } from '@/components/status-badge';
import { RoutingMode } from '@/types/trips';
import { getApiErrorMessage } from '@/utils/api-error';
import {
  formatCoord,
  formatDistance,
  formatDuration,
  formatSignedDistance,
  formatSignedDuration,
} from '@/utils/format';

export default function DriverTripDetailScreen() {
  const params = useLocalSearchParams<{ tripId: string }>();
  const tripId = Array.isArray(params.tripId) ? params.tripId[0] : params.tripId;
  const queryClient = useQueryClient();

  const [sortBy, setSortBy] = useState<RoutingMode>('time');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(
    null,
  );
  const [actionError, setActionError] = useState('');

  const {
    data: trip,
    isLoading,
    error,
    refetch: refetchTrip,
  } = useQuery({
    queryKey: ['driver-trip', tripId],
    queryFn: () => getTripById(tripId),
    enabled: Boolean(tripId),
  });

  const {
    data: recData,
    isLoading: isRecsLoading,
    error: recsError,
    refetch: refetchRecs,
  } = useQuery({
    queryKey: ['trip-recommendations', tripId, sortBy],
    queryFn: () => getRecommendations(tripId, sortBy),
    enabled: Boolean(tripId) && trip?.status === 'AVAILABLE',
  });

  const invalidateTrip = () => {
    void queryClient.invalidateQueries({ queryKey: ['driver-trip', tripId] });
    void queryClient.invalidateQueries({ queryKey: ['driver-trips'] });
    void queryClient.invalidateQueries({
      queryKey: ['trip-recommendations', tripId],
    });
  };

  const acceptMutation = useMutation({
    mutationFn: (requestId: string) => acceptPassenger(tripId, requestId),
    onSuccess: () => {
      setActionError('');
      setSelectedRequestId(null);
      invalidateTrip();
    },
    onError: (err) => setActionError(getApiErrorMessage(err)),
  });

  const cancelMutation = useMutation({
    mutationFn: () => cancelTrip(tripId),
    onSuccess: () => {
      setActionError('');
      invalidateTrip();
    },
    onError: (err) => setActionError(getApiErrorMessage(err)),
  });

  const startMutation = useMutation({
    mutationFn: () => startTrip(tripId),
    onSuccess: () => {
      setActionError('');
      invalidateTrip();
    },
    onError: (err) => setActionError(getApiErrorMessage(err)),
  });

  const completeMutation = useMutation({
    mutationFn: () => completeTrip(tripId),
    onSuccess: () => {
      setActionError('');
      invalidateTrip();
    },
    onError: (err) => setActionError(getApiErrorMessage(err)),
  });

  const selectedRec = useMemo(() => {
    if (!recData || !selectedRequestId) return null;
    return (
      recData.recommendations.find((r) => r.requestId === selectedRequestId) ??
      null
    );
  }, [recData, selectedRequestId]);

  const { markers, polylines } = useMemo<{
    markers: MapMarker[];
    polylines: MapPolyline[];
  }>(() => {
    if (!trip) return { markers: [], polylines: [] };

    const mapMarkers: MapMarker[] = [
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
    ];

    const mapLines: MapPolyline[] = [];

    if (trip.routeGeometry && trip.routeGeometry.length > 0) {
      mapLines.push({
        id: 'driver-route',
        coordinates: trip.routeGeometry,
        color: selectedRec ? '#94A3B8' : '#2563EB',
        width: selectedRec ? 3 : 5,
        dashed: Boolean(selectedRec),
      });
    }

    if (trip.status === 'AVAILABLE' && selectedRec) {
      mapMarkers.push(
        {
          id: 'cand-pickup',
          latitude: selectedRec.pickup.latitude,
          longitude: selectedRec.pickup.longitude,
          label: `B · Pickup (${selectedRec.passengerName})`,
          color: '#16A34A',
        },
        {
          id: 'cand-dest',
          latitude: selectedRec.destination.latitude,
          longitude: selectedRec.destination.longitude,
          label: `C · Dropoff (${selectedRec.passengerName})`,
          color: '#F59E0B',
        },
      );

      if (selectedRec.candidateGeometry.length > 0) {
        mapLines.push({
          id: 'candidate-route',
          coordinates: selectedRec.candidateGeometry,
          color: '#16A34A',
          width: 5,
        });
      }
    } else if (trip.passengerRequest) {
      const req = trip.passengerRequest;
      const pName = req.passenger?.name ?? 'Passenger';
      mapMarkers.push(
        {
          id: 'matched-pickup',
          latitude: req.pickupLatitude,
          longitude: req.pickupLongitude,
          label: `B · Pickup (${pName})`,
          color: '#16A34A',
        },
        {
          id: 'matched-dest',
          latitude: req.destinationLatitude,
          longitude: req.destinationLongitude,
          label: `C · Dropoff (${pName})`,
          color: '#F59E0B',
        },
      );
    }

    return { markers: mapMarkers, polylines: mapLines };
  }, [trip, selectedRec]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !trip) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.center}>
          <Text style={styles.errorText}>
            {error ? getApiErrorMessage(error) : 'Trip not found'}
          </Text>
          <Pressable
            style={styles.secondaryButton}
            onPress={() => {
              if (error) {
                void refetchTrip();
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

  const busy =
    acceptMutation.isPending ||
    cancelMutation.isPending ||
    startMutation.isPending ||
    completeMutation.isPending;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backLink}>← Back to Trips</Text>
          </Pressable>
          <StatusBadge status={trip.status} />
        </View>

        <Text style={styles.title}>Trip Details</Text>

        <CarpoolMap markers={markers} polylines={polylines} height={280} />

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Baseline Route (A → D)</Text>
          <View style={styles.metricsRow}>
            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Distance</Text>
              <Text style={styles.metricValue}>
                {formatDistance(trip.originalDistance)}
              </Text>
            </View>
            <View style={styles.metricBox}>
              <Text style={styles.metricLabel}>Travel Time</Text>
              <Text style={styles.metricValue}>
                {formatDuration(trip.originalTravelTime)}
              </Text>
            </View>
          </View>
          <Text style={styles.coordLine}>
            A:{' '}
            {formatCoord({
              latitude: trip.startLatitude,
              longitude: trip.startLongitude,
            })}
          </Text>
          <Text style={styles.coordLine}>
            D:{' '}
            {formatCoord({
              latitude: trip.destinationLatitude,
              longitude: trip.destinationLongitude,
            })}
          </Text>
        </View>

        {trip.passengerRequest && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Matched Passenger</Text>
            <Text style={styles.passengerName}>
              {trip.passengerRequest.passenger?.name ?? 'Passenger'}
            </Text>
            <Text style={styles.coordLine}>
              B (Pickup):{' '}
              {formatCoord({
                latitude: trip.passengerRequest.pickupLatitude,
                longitude: trip.passengerRequest.pickupLongitude,
              })}
            </Text>
            <Text style={styles.coordLine}>
              C (Dropoff):{' '}
              {formatCoord({
                latitude: trip.passengerRequest.destinationLatitude,
                longitude: trip.passengerRequest.destinationLongitude,
              })}
            </Text>
          </View>
        )}

        {actionError !== '' && (
          <Text style={styles.errorText}>{actionError}</Text>
        )}

        {trip.status === 'AVAILABLE' && (
          <Pressable
            style={[styles.dangerButton, busy && styles.disabledButton]}
            disabled={busy}
            onPress={() => cancelMutation.mutate()}
          >
            {cancelMutation.isPending ? (
              <ActivityIndicator color="#DC2626" />
            ) : (
              <Text style={styles.dangerButtonText}>Cancel Trip</Text>
            )}
          </Pressable>
        )}

        {trip.status === 'MATCHED' && (
          <Pressable
            style={[styles.primaryButton, busy && styles.disabledButton]}
            disabled={busy}
            onPress={() => startMutation.mutate()}
          >
            {startMutation.isPending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>Start Trip</Text>
            )}
          </Pressable>
        )}

        {trip.status === 'IN_PROGRESS' && (
          <Pressable
            style={[styles.successButton, busy && styles.disabledButton]}
            disabled={busy}
            onPress={() => completeMutation.mutate()}
          >
            {completeMutation.isPending ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>Complete Trip</Text>
            )}
          </Pressable>
        )}

        {trip.status === 'AVAILABLE' && (
          <View style={styles.poolSection}>
            <View style={styles.poolHeader}>
              <Text style={styles.sectionTitle}>Passenger Pool</Text>
              <View style={styles.sortToggle}>
                {(['time', 'distance'] as RoutingMode[]).map((mode) => (
                  <Pressable
                    key={mode}
                    style={[
                      styles.sortChip,
                      sortBy === mode && styles.sortChipActive,
                    ]}
                    onPress={() => setSortBy(mode)}
                  >
                    <Text
                      style={[
                        styles.sortChipText,
                        sortBy === mode && styles.sortChipTextActive,
                      ]}
                    >
                      {mode === 'time' ? 'Time' : 'Distance'}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <Text style={styles.poolHint}>
              Tap a recommendation to preview the detour route (A → B → C → D)
              on the map.
            </Text>

            {isRecsLoading ? (
              <ActivityIndicator
                style={styles.loaderSpacing}
                color="#2563EB"
              />
            ) : recsError ? (
              <View style={styles.card}>
                <Text style={styles.errorText}>
                  {getApiErrorMessage(recsError)}
                </Text>
                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => {
                    void refetchRecs();
                  }}
                >
                  <Text style={styles.secondaryButtonText}>Retry</Text>
                </Pressable>
              </View>
            ) : !recData || recData.recommendations.length === 0 ? (
              <View style={styles.card}>
                <Text style={styles.emptyText}>
                  No available passenger requests match right now.
                </Text>
              </View>
            ) : (
              recData.recommendations.map((rec, index) => {
                const isSelected = selectedRequestId === rec.requestId;
                return (
                  <Pressable
                    key={rec.requestId}
                    style={[
                      styles.recCard,
                      isSelected && styles.recCardSelected,
                    ]}
                    onPress={() =>
                      setSelectedRequestId(isSelected ? null : rec.requestId)
                    }
                  >
                    <View style={styles.recTop}>
                      <Text style={styles.recName}>
                        #{index + 1} · {rec.passengerName}
                      </Text>
                      <Text style={styles.detourPill}>
                        {sortBy === 'time'
                          ? formatSignedDuration(rec.addedTravelTime)
                          : formatSignedDistance(rec.addedDistance)}
                      </Text>
                    </View>

                    <Text style={styles.recMeta}>
                      Detour: {formatSignedDuration(rec.addedTravelTime)} ·{' '}
                      {formatSignedDistance(rec.addedDistance)}
                    </Text>
                    <Text style={styles.recMeta}>
                      Total: {formatDuration(rec.candidateTravelTime)} ·{' '}
                      {formatDistance(rec.candidateDistance)}
                    </Text>

                    <View style={styles.recActions}>
                      <Pressable
                        style={styles.previewButton}
                        onPress={() =>
                          setSelectedRequestId(
                            isSelected ? null : rec.requestId,
                          )
                        }
                      >
                        <Text style={styles.previewButtonText}>
                          {isSelected ? 'Hide Preview' : 'Preview Route'}
                        </Text>
                      </Pressable>

                      <Pressable
                        style={[
                          styles.acceptButton,
                          busy && styles.disabledButton,
                        ]}
                        disabled={busy}
                        onPress={() => acceptMutation.mutate(rec.requestId)}
                      >
                        {acceptMutation.isPending &&
                        acceptMutation.variables === rec.requestId ? (
                          <ActivityIndicator color="#FFFFFF" size="small" />
                        ) : (
                          <Text style={styles.acceptButtonText}>Accept</Text>
                        )}
                      </Pressable>
                    </View>
                  </Pressable>
                );
              })
            )}
          </View>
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
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricLabel: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 2,
  },
  metricValue: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '700',
  },
  coordLine: {
    color: '#475569',
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
  passengerName: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  successButton: {
    backgroundColor: '#16A34A',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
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
    alignItems: 'center',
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
  },
  emptyText: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
  },
  poolSection: {
    gap: 10,
    marginTop: 4,
  },
  poolHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  poolHint: {
    color: '#64748B',
    fontSize: 13,
  },
  sortToggle: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    padding: 2,
  },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  sortChipActive: {
    backgroundColor: '#FFFFFF',
  },
  sortChipText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '600',
  },
  sortChipTextActive: {
    color: '#2563EB',
  },
  loaderSpacing: {
    marginVertical: 20,
  },
  recCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    gap: 6,
  },
  recCardSelected: {
    borderColor: '#16A34A',
    backgroundColor: '#F0FDF4',
  },
  recTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recName: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
  },
  detourPill: {
    color: '#15803D',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    fontSize: 12,
    fontWeight: '700',
  },
  recMeta: {
    color: '#475569',
    fontSize: 13,
  },
  recActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  previewButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  previewButtonText: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '600',
  },
  acceptButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
