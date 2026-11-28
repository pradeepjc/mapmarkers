import { Stack } from 'expo-router';

/**
 * Root layout for the app (Expo Router).
 * Wraps every screen in a stack navigator, which supplies the header bar.
 */
const Layout = () => (
	<Stack>
		{/* Home screen (app/index.tsx). Android left-aligns header titles by default,
		    so headerTitleAlign keeps "Home" centered there too (iOS always centers it). */}
		<Stack.Screen name="index" options={{ title: 'Home', headerTitleAlign: 'center' }} />
	</Stack>
);

export default Layout;
