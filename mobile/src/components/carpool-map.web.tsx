import type LType from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import { DEFAULT_MAP_CENTER } from '@/utils/format';
import { CarpoolMapProps, MapMarker, MapPolyline } from './carpool-map.types';

function createBadgeIcon(L: typeof LType, label: string, color: string) {
  const short = label.trim().charAt(0).toUpperCase() || '•';
  return L.divIcon({
    className: '',
    html: `<div style="
      width:26px;height:26px;border-radius:999px;
      background:${color};color:#fff;font-weight:700;font-size:12px;
      display:flex;align-items:center;justify-content:center;
      border:2px solid #fff;box-shadow:0 2px 6px rgba(15,23,42,0.35);
    ">${short}</div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
}

function renderOverlays(
  L: typeof LType,
  map: LType.Map,
  group: LType.LayerGroup,
  markers: MapMarker[],
  polylines: MapPolyline[],
) {
  group.clearLayers();
  const boundsPoints: LType.LatLngExpression[] = [];

  for (const line of polylines) {
    if (line.coordinates.length === 0) continue;
    const latLngs: LType.LatLngExpression[] = line.coordinates.map(
      ([lon, lat]) => [lat, lon],
    );
    L.polyline(latLngs, {
      color: line.color,
      weight: line.width ?? 4,
      dashArray: line.dashed ? '8 6' : undefined,
      opacity: 0.9,
    }).addTo(group);
    boundsPoints.push(...latLngs);
  }

  for (const marker of markers) {
    const latLng: LType.LatLngExpression = [marker.latitude, marker.longitude];
    L.marker(latLng, {
      icon: createBadgeIcon(L, marker.label, marker.color),
      title: marker.label,
    })
      .bindTooltip(marker.label)
      .addTo(group);
    boundsPoints.push(latLng);
  }

  if (boundsPoints.length >= 2) {
    map.fitBounds(L.latLngBounds(boundsPoints), {
      padding: [36, 36],
      maxZoom: 16,
    });
  } else if (boundsPoints.length === 1) {
    map.setView(boundsPoints[0], 15);
  }
}

export function CarpoolMap({
  markers,
  polylines = [],
  onPressCoordinate,
  height = 280,
}: CarpoolMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const layerGroupRef = useRef<LType.LayerGroup | null>(null);
  const leafletRef = useRef<typeof LType | null>(null);
  const onPressRef = useRef(onPressCoordinate);
  const markersRef = useRef(markers);
  const polylinesRef = useRef(polylines);

  useEffect(() => {
    onPressRef.current = onPressCoordinate;
  }, [onPressCoordinate]);

  useEffect(() => {
    markersRef.current = markers;
    polylinesRef.current = polylines;

    if (leafletRef.current && mapRef.current && layerGroupRef.current) {
      renderOverlays(
        leafletRef.current,
        mapRef.current,
        layerGroupRef.current,
        markers,
        polylines,
      );
    }
  }, [markers, polylines]);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) {
      return;
    }

    let cancelled = false;

    void import('leaflet').then((leafletModule) => {
      if (cancelled || !containerRef.current || mapRef.current) {
        return;
      }

      const L = leafletModule.default ?? leafletModule;
      leafletRef.current = L;

      const map = L.map(containerRef.current, {
        center: [DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude],
        zoom: 14,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }).addTo(map);

      const group = L.layerGroup().addTo(map);
      mapRef.current = map;
      layerGroupRef.current = group;

      map.on('click', (event: LType.LeafletMouseEvent) => {
        if (onPressRef.current) {
          onPressRef.current({
            latitude: event.latlng.lat,
            longitude: event.latlng.lng,
          });
        }
      });

      renderOverlays(L, map, group, markersRef.current, polylinesRef.current);
    });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []);

  return (
    <View style={[styles.container, { height }]}>
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          cursor: onPressCoordinate ? 'crosshair' : 'grab',
        }}
      />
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
});
