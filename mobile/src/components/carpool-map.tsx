import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

import { DEFAULT_MAP_CENTER } from '@/utils/format';
import { CarpoolMapProps } from './carpool-map.types';

export function CarpoolMap({
  markers,
  polylines = [],
  onPressCoordinate,
  height = 280,
}: CarpoolMapProps) {
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    const coords = [
      ...markers.map((m) => ({
        latitude: m.latitude,
        longitude: m.longitude,
      })),
      ...polylines.flatMap((line) =>
        line.coordinates.map(([lon, lat]) => ({
          latitude: lat,
          longitude: lon,
        })),
      ),
    ];

    if (coords.length >= 2 && mapRef.current) {
      mapRef.current.fitToCoordinates(coords, {
        edgePadding: { top: 48, right: 48, bottom: 48, left: 48 },
        animated: true,
      });
    } else if (coords.length === 1 && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: coords[0].latitude,
          longitude: coords[0].longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        },
        250,
      );
    }
  }, [markers, polylines]);

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: DEFAULT_MAP_CENTER.latitude,
          longitude: DEFAULT_MAP_CENTER.longitude,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
        onPress={(event) => {
          if (onPressCoordinate) {
            onPressCoordinate(event.nativeEvent.coordinate);
          }
        }}
      >
        {polylines.map((line) => (
          <Polyline
            key={line.id}
            coordinates={line.coordinates.map(([lon, lat]) => ({
              latitude: lat,
              longitude: lon,
            }))}
            strokeColor={line.color}
            strokeWidth={line.width ?? 4}
            lineDashPattern={line.dashed ? [8, 6] : undefined}
          />
        ))}

        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            title={marker.label}
            pinColor={marker.color}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#E2E8F0',
  },
  map: {
    flex: 1,
  },
});
