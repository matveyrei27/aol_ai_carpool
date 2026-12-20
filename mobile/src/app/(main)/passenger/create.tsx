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

import { createRequest } from '@/api/passengers';
import { CarpoolMap } from '@/components/carpool-map';
import { MapMarker } from '@/components/carpool-map.types';
import { Coordinate } from '@/types/trips';
import { getApiErrorMessage } from '@/utils/api-error';

type PinTarget = 'pickup' | 'destination';

export default function CreatePassengerRequestScreen() {
  const queryClient = useQueryClient();

  const [activePin, setActivePin] = useState<PinTarget>('pickup');
  const [pickupLat, setPickupLat] = useState('');
  const [pickupLng, setPickupLng] = useState('');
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

  const pickupCoord = useMemo(
    () => parseCoord(pickupLat, pickupLng),
    [pickupLat, pickupLng],
  );
  const destCoord = useMemo(
    () => parseCoord(destLat, destLng),
    [destLat, destLng],
  );

  const markers = useMemo<MapMarker[]>(() => {
    const list: MapMarker[] = [];
    if (pickupCoord) {
      list.push({
        id: 'pickup',
        latitude: pickupCoord.latitude,
        longitude: pickupCoord.longitude,
        label: 'B · Pickup',
        color: '#16A34A',
      });
    }
    if (destCoord) {
      list.push({
        id: 'destination',
        latitude: destCoord.latitude,
        longitude: destCoord.longitude,
        label: 'C · Destination',
        color: '#F59E0B',
      });
    }
    return list;
  }, [pickupCoord, destCoord]);

  const mutation = useMutation({
    mutationFn: createRequest,
    onSuccess: (req) => {
      void queryClient.invalidateQueries({ queryKey: ['passenger-requests'] });
      router.replace(`/(main)/passenger/${req.id}`);
    },
    onError: (err) => {
      setFormError(getApiErrorMessage(err));
    },
  });

  const handleMapPress = (coord: Coordinate) => {
    setFormError('');
    const latText = coord.latitude.toFixed(6);
    const lngText = coord.longitude.toFixed(6);

    if (activePin === 'pickup') {
      setPickupLat(latText);
      setPickupLng(lngText);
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
    if (!pickupCoord || !destCoord) {
      setFormError(
        'Please pick both Pickup (B) and Destination (C) on the map or enter valid coordinates.',
      );
      return;
    }

    mutation.mutate({
      pickupLatitude: pickupCoord.latitude,
      pickupLongitude: pickupCoord.longitude,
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
            <Text style={styles.backLink}>← Back to Requests</Text>
          </Pressable>
          <Text style={styles.title}>Request a Ride</Text>
          <Text style={styles.subtitle}>
            Tap the map to set your Pickup (B) and Destination (C), or enter
            coordinates manually.
          </Text>

          <View style={styles.toggleRow}>
            <Pressable
              style={[
                styles.toggleButton,
                activePin === 'pickup' && styles.toggleButtonActivePickup,
              ]}
              onPress={() => setActivePin('pickup')}
            >
              <Text
                style={[
                  styles.toggleText,
                  activePin === 'pickup' && styles.toggleTextActivePickup,
                ]}
              >
                Pick Pickup (B)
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
                Pick Destination (C)
              </Text>
            </Pressable>
          </View>

          <CarpoolMap
            markers={markers}
            onPressCoordinate={handleMapPress}
            height={280}
          />

          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Pickup Coordinates (B)</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                placeholder="Latitude"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={pickupLat}
                onChangeText={setPickupLat}
              />
              <TextInput
                style={styles.input}
                placeholder="Longitude"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={pickupLng}
                onChangeText={setPickupLng}
              />
            </View>

            <Text style={[styles.sectionLabel, styles.spacingTop]}>
              Destination Coordinates (C)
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
                setPickupLat('');
                setPickupLng('');
                setDestLat('');
                setDestLng('');
                setActivePin('pickup');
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
                <Text style={styles.primaryButtonText}>Submit Request</Text>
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
  toggleButtonActivePickup: {
    borderColor: '#16A34A',
    backgroundColor: '#F0FDF4',
  },
  toggleButtonActiveDest: {
    borderColor: '#F59E0B',
    backgroundColor: '#FFFBEB',
  },
  toggleText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '600',
  },
  toggleTextActivePickup: {
    color: '#15803D',
  },
  toggleTextActiveDest: {
    color: '#B45309',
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
