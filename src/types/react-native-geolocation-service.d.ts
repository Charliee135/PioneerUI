declare module 'react-native-geolocation-service' {
  export interface GeolocationCoordinates {
    latitude: number;
    longitude: number;
    accuracy: number;
    altitude: number | null;
    heading: number | null;
    speed: number | null;
  }

  export interface GeolocationPosition {
    coords: GeolocationCoordinates;
    timestamp: number;
  }

  export interface GeolocationError {
    code: number;
    message: string;
  }

  export interface GeolocationOptions {
    enableHighAccuracy?: boolean;
    timeout?: number;
    maximumAge?: number;
    distanceFilter?: number;
  }

  export type AuthorizationStatus =
    | 'disabled'
    | 'granted'
    | 'denied'
    | 'restricted';

  interface GeolocationStatic {
    requestAuthorization: (
      level?: 'whenInUse' | 'always',
    ) => Promise<AuthorizationStatus>;
    getCurrentPosition: (
      successCallback: (position: GeolocationPosition) => void,
      errorCallback?: (error: GeolocationError) => void,
      options?: GeolocationOptions,
    ) => void;
  }

  const Geolocation: GeolocationStatic;
  export default Geolocation;
}
