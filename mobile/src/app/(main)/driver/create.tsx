import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { createTrip } from '@/api/drivers';
import { CarpoolMap } from '@/components/carpool-map';
import { MapMarker } from '@/components/carpool-map.types';
import { Coordinate } from '@/types/trips';
import { getApiErrorMessage } from '@/utils/api-error';

type PinTarget = 'start' | 'destination';

export default function CreateDriverTripScreen() {
  const queryClient = useQueryClient();

  const [activePin, setActivePin] = useState<PinTarget>('start');
  const [startLat, setStartLat] = useState('');
  const [startLng, setStartLng] = useState('');
  const [destLat, setDestLat] = useState('');
  const [destLng, setDestLng] = useState('');
  const [formError, setFormError] = useState('');

  const parseCoord = (latStr: string, lngStr: string): Coordinate | null => {
    const lat = Number.parseFloat(latStr);
    const lng = Number.parseFloat(lngStr);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
    return { latitude: lat, longitude: lng };
  };

  const startCoord = useMemo(
    () => parseCoord(startLat, startLng),
    [startLat, startLng],
  );
  const destCoord = useMemo(
    () => parseCoord(destLat, destLng),
    [destLat, destLng],
  );

  const markers = useMemo<MapMarker[]>(() => {
    const list: MapMarker[] = [];
    if (startCoord) {
      list.push({
        id: 'start',
        latitude: startCoord.latitude,
        longitude: startCoord.longitude,
        label: 'A · Start',
        color: '#2563EB',
      });
    }
    if (destCoord) {
      list.push({
        id: 'destination',
        latitude: destCoord.latitude,
        longitude: destCoord.longitude,
        label: 'D · Destination',
        color: '#DC2626',
      });
    }
    return list;
  }, [startCoord, destCoord]);

  const mutation = useMutation({
    mutationFn: createTrip,
    onSuccess: (trip) => {
      void queryClient.invalidateQueries({ queryKey: ['driver-trips'] });
      router.replace(`/(main)/driver/${trip.id}`);
    },
    onError: (err) => {
      setFormError(getApiErrorMessage(err));
    },
  });

  const handleMapPress = (coord: Coordinate) => {
    setFormError('');
    const latText = coord.latitude.toFixed(6);
    const lngText = coord.longitude.toFixed(6);

    if (activePin === 'start') {
      setStartLat(latText);
      setStartLng(lngText);
      if (!destCoord) {
        setActivePin('destination');
      }
    } else {
      setDestLat(latText);
      setDestLng(lngText);
    }
  };

  const handleSubmit = () => {
    setFormError('');
    if (!startCoord || !destCoord) {
      setFormError(
        'Please pick both Start (A) and Destination (D) on the map or enter valid coordinates.',
      );
      return;
    }

    mutation.mutate({
      startLatitude: startCoord.latitude,
      startLongitude: startCoord.longitude,
      destinationLatitude: destCoord.latitude,
      destinationLongitude: destCoord.longitude,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backLink}>← Back to Trips</Text>
          </Pressable>
          <Text style={styles.title}>Create Driver Trip</Text>
          <Text style={styles.subtitle}>
            Tap the map to set your Start (A) and Destination (D), or enter
            coordinates manually.
          </Text>

          <View style={styles.toggleRow}>
            <Pressable
              style={[
                styles.toggleButton,
                activePin === 'start' && styles.toggleButtonActive,
              ]}
              onPress={() => setActivePin('start')}
            >
              <Text
                style={[
                  styles.toggleText,
                  activePin === 'start' && styles.toggleTextActive,
                ]}
              >
                Pick Start (A)
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.toggleButton,
                activePin === 'destination' && styles.toggleButtonActiveDest,
              ]}
              onPress={() => setActivePin('destination')}
            >
              <Text
                style={[
                  styles.toggleText,
                  activePin === 'destination' && styles.toggleTextActiveDest,
                ]}
              >
                Pick Destination (D)
              </Text>
            </Pressable>
          </View>

          <CarpoolMap
            markers={markers}
            onPressCoordinate={handleMapPress}
            height={280}
          />

          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Start Coordinates (A)</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Latitude"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={startLat}
                onChangeText={setStartLat}
              />
              <TextInput
                style={styles.input}
                placeholder="Longitude"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={startLng}
                onChangeText={setStartLng}
              />
            </View>

            <Text style={[styles.sectionLabel, styles.spacingTop]}>
              Destination Coordinates (D)
            </Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Latitude"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={destLat}
                onChangeText={setDestLat}
              />
              <TextInput
                style={styles.input}
                placeholder="Longitude"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={destLng}
                onChangeText={setDestLng}
              />
            </View>
          </View>

          {formError !== '' && (
            <Text style={styles.errorText}>{formError}</Text>
          )}

          <View style={styles.actions}>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => {
                setStartLat('');
                setStartLng('');
                setDestLat('');
                setDestLng('');
                setActivePin('start');
                setFormError('');
              }}
            >
              <Text style={styles.secondaryButtonText}>Clear</Text>
            </Pressable>

            <Pressable
              style={[
                styles.primaryButton,
                mutation.isPending && styles.disabledButton,
              ]}
              onPress={handleSubmit}
              disabled={mutation.isPending}
            >
              {mutation.isPending ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.primaryButtonText}>Create Trip</Text>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  flex: {
    flex: 1,
  },
  container: {
    padding: 20,
    gap: 14,
    paddingBottom: 32,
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
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    lineHeight: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 10,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  toggleButtonActive: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  toggleButtonActiveDest: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  toggleText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: '#2563EB',
  },
  toggleTextActiveDest: {
    color: '#DC2626',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
  },
  sectionLabel: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  spacingTop: {
    marginTop: 14,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 13,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  secondaryButton: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#475569',
    fontWeight: '600',
  },
  primaryButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.6,
  },
});
