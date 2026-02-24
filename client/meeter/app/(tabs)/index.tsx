import * as Location from 'expo-location';
import React, { useEffect, useRef } from "react";
import { Image, StyleSheet, View } from "react-native";
import MapView, { type Region, Marker } from "react-native-maps";

const initialRegion: Region = {
  latitude: 50.08,
  longitude: 14.43,
  latitudeDelta: 0.1,
  longitudeDelta: 0.1,
};

const markerCoordinate1 = {
  latitude: 50.103616,
  longitude: 14.43169,
};

const markerCoordinate2 = {
  latitude: 50.0906616,
  longitude: 14.42169,
};

const markerCoordinate3 = {
  latitude: 50.082616,
  longitude: 14.42169,
};

export default function App() {
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const nextRegion: Region = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
      mapRef.current?.animateToRegion(nextRegion, 750);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation
        showsMyLocationButton
      >
        <Marker
          coordinate={markerCoordinate1}
          title="Adam Mácha"
          description="HC Kobra Praha"
          anchor={{ x: 0.5, y: 1 }}
        >
          <Image
            source={require("../../assets/images/adam.png")}
            style={styles.markerImage}
          />
        </Marker>
        <Marker
          coordinate={markerCoordinate2}
          title="Adam Coubal"
          description="CEO Alion Aviation"
          anchor={{ x: 0.5, y: 1 }}
        >
          <Image
            source={require("../../assets/images/adamC.png")}
            style={styles.markerImage}
          />
        </Marker>
        <Marker
          coordinate={markerCoordinate3}
          title="Petr Heřman"
          description="Basketbalista"
          anchor={{ x: 0.5, y: 1 }}
        >
          <Image
            source={require("../../assets/images/peta.png")}
            style={styles.markerImage}
          />
        </Marker>
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
  markerImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});
