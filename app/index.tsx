import { useNavigation } from 'expo-router';
import { useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Region } from 'react-native-maps';

/**
 * Region the map opens on, centered on the University of Oklahoma campus in Norman.
 *
 * The deltas set the zoom: how many degrees of latitude/longitude are visible.
 * They are sized so all four markers fit on screen while OU stays centered:
 * - Farthest north/south of OU is Great Salt Plains, ~1.54° north -> needs at least 3.08°; 3.6 adds margin.
 * - Farthest east/west is Wichita Mountains, ~1.27° west -> needs at least 2.54°; 3.0 adds margin.
 */
const INITIAL_REGION = {
	latitude: 35.205894,
	longitude: -97.445717,
	latitudeDelta: 3.6,
	longitudeDelta: 3.0
};

/**
 * Places in Oklahoma to pin on the map.
 * Title and description appear in the callout when a pin is tapped.
 * Add, remove, or edit entries here. If a new marker is farther from OU,
 * widen INITIAL_REGION's deltas so it is still visible on load.
 */
const MARKERS = [
	{
		title: 'University of Oklahoma',
		description: 'Norman · Home of the Sooners',
		latitude: 35.2059,
		longitude: -97.4423
	},
	{
		title: 'Oklahoma State Capitol',
		description: 'Oklahoma City · Seat of the state legislature',
		latitude: 35.4923,
		longitude: -97.5033
	},
	{
		title: 'Wichita Mountains Wildlife Refuge',
		description: 'Near Lawton · Bison, longhorns & granite peaks',
		latitude: 34.735,
		longitude: -98.713
	},
	{
		title: 'Great Salt Plains',
		description: 'Jet · Dig for hourglass-shaped selenite crystals',
		latitude: 36.75,
		longitude: -98.23
	}
];

/**
 * Region the "Focus" button animates to: U.S. Bank Stadium, Minneapolis.
 * A small delta (~1 km across) zooms in far enough for Google Maps to label the stadium.
 */
const US_BANK_STADIUM = {
	latitude: 44.973774,
	longitude: -93.258736,
	latitudeDelta: 0.01,
	longitudeDelta: 0.01
};

/** Home screen: a full-screen map with Oklahoma markers and a "Focus" header button. */
export default function App() {
	const navigation = useNavigation();

	// Reference to the MapView so we can call its methods (e.g. animateToRegion)
	const mapRef = useRef<MapView>(null);

	// Put a "Focus" button on the left side of this screen's header
	useEffect(() => {
		navigation.setOptions({
			headerLeft: () => (
				<TouchableOpacity onPress={focusMap}>
					<View style={{ padding: 10 }}>
						<Text>Focus</Text>
					</View>
				</TouchableOpacity>
			)
		});
	}, [navigation]);

	//Nothing about where the focus should be is mentioned, so it is going to be the Home of the Vikings
	const focusMap = () => {
		mapRef.current?.animateToRegion(US_BANK_STADIUM);

		// Or change the camera with a duration
		// mapRef.current?.animateCamera({ center: US_BANK_STADIUM, zoom: 15 }, { duration: 2000 });
	};

	// Called after the user finishes panning/zooming; logs the visible region (useful for picking coordinates)
	const onRegionChange = (region: Region) => {
		console.log(region);
	};

	return (
		<View style={{ flex: 1 }}>
			<MapView
				style={StyleSheet.absoluteFill} // fill the whole screen below the header
				initialRegion={INITIAL_REGION}
				showsUserLocation // blue dot for the device's location (needs location permission)
				showsMyLocationButton // button to jump to the user's location
				provider={PROVIDER_GOOGLE} // use Google Maps on both platforms (iOS would default to Apple Maps)
				ref={mapRef}
				onRegionChangeComplete={onRegionChange}
			>
				{/* One pin per entry in MARKERS; title is unique, so it doubles as the React key */}
				{MARKERS.map((marker) => (
					<Marker
						key={marker.title}
						title={marker.title}
						description={marker.description}
						coordinate={{ latitude: marker.latitude, longitude: marker.longitude }}
					/>
				))}
			</MapView>
		</View>
	);
}
