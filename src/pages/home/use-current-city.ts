import {useCallback, useEffect, useMemo, useState} from 'react';
import {PermissionsAndroid, Platform} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {getAddressByLocation} from '../../api/starting_point_map';
import {useTranslation} from '../../i18n';

type LocationStatus = 'idle' | 'loading' | 'success' | 'permission_denied' | 'error';

interface UseCurrentCityResult {
  cityName: string;
  isLoading: boolean;
  canRequestPermission: boolean;
  refreshLocation: () => Promise<void>;
}

const extractCityName = (regeocode: any): string | null => {
  const addressComponent = regeocode?.addressComponent;

  if (!addressComponent) {
    return null;
  }

  const city = addressComponent.city;

  if (typeof city === 'string' && city.trim()) {
    return city.trim();
  }

  if (Array.isArray(city) && city.length > 0) {
    return String(city[0]).trim();
  }

  if (typeof addressComponent.province === 'string' && addressComponent.province.trim()) {
    return addressComponent.province.trim();
  }

  return null;
};

const requestAndroidPermission = async ({
  title,
  message,
  allowLabel,
  laterLabel,
}: {
  title: string;
  message: string;
  allowLabel: string;
  laterLabel: string;
}): Promise<boolean> => {
  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    {
      title,
      message,
      buttonPositive: allowLabel,
      buttonNegative: laterLabel,
    },
  );

  return result === PermissionsAndroid.RESULTS.GRANTED;
};

const requestLocationPermission = async (copy: {
  permissionTitle: string;
  permissionMessage: string;
  permissionAllow: string;
  permissionLater: string;
}): Promise<boolean> => {
  if (Platform.OS === 'android') {
    return requestAndroidPermission({
      title: copy.permissionTitle,
      message: copy.permissionMessage,
      allowLabel: copy.permissionAllow,
      laterLabel: copy.permissionLater,
    });
  }

  const authorization = await Geolocation.requestAuthorization('whenInUse');
  return authorization === 'granted';
};

const getCurrentCoordinates = async (): Promise<{
  latitude: number;
  longitude: number;
}> =>
  new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      error => reject(error),
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000,
      },
    );
  });

export const useCurrentCity = (): UseCurrentCityResult => {
  const {t} = useTranslation();
  const locationCopy = useMemo(
    () => ({
      loading: t('home.location.loading'),
      retry: t('home.location.retry'),
      error: t('home.location.error'),
      permissionTitle: t('home.location.permissionTitle'),
      permissionMessage: t('home.location.permissionMessage'),
      permissionAllow: t('home.location.permissionAllow'),
      permissionLater: t('home.location.permissionLater'),
    }),
    [t],
  );
  const [status, setStatus] = useState<LocationStatus>('idle');
  const [cityName, setCityName] = useState(locationCopy.loading);

  const refreshLocation = useCallback(async () => {
    setStatus('loading');
    setCityName(locationCopy.loading);

    try {
      const hasPermission = await requestLocationPermission(locationCopy);

      if (!hasPermission) {
        setStatus('permission_denied');
        setCityName(locationCopy.retry);
        return;
      }

      const {latitude, longitude} = await getCurrentCoordinates();
      const regeocode = await getAddressByLocation(
        String(longitude),
        String(latitude),
      );
      const resolvedCityName = extractCityName(regeocode);

      if (!resolvedCityName) {
        setStatus('error');
        setCityName(locationCopy.error);
        return;
      }

      setStatus('success');
      setCityName(resolvedCityName);
    } catch (error) {
      console.error('Failed to resolve current city:', error);
      setStatus('error');
      setCityName(locationCopy.error);
    }
  }, [locationCopy]);

  useEffect(() => {
    void refreshLocation();
  }, [refreshLocation]);

  return {
    cityName,
    isLoading: status === 'loading',
    canRequestPermission: status === 'permission_denied',
    refreshLocation,
  };
};
