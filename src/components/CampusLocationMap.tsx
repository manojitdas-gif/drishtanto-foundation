import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMapView,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Compass, ExternalLink, Layers, Loader2, MapPin, RefreshCw } from 'lucide-react';
import { FOUNDATION_INFO } from '../data/foundationData';
import { GoogleMapsPinIcon } from './BrandIcons';

interface ResolvedCampusLocation {
  location: google.maps.LatLngLiteral;
  title: string;
  address: string;
  mapsUri: string;
}

const PLACE_QUERIES = [
  'Drishtanto Foundation Mirzapur Tarakeswar Hooghly 712410',
  'Loknath Parambua Road Mirzapur Tarakeswar Hooghly 712410',
];

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? err.message : String(err ?? '');
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.toLowerCase().includes('quota')
  );
}

function CampusMapInner({
  mapView,
  onRecenterReady,
}: {
  mapView: 'roadmap' | 'hybrid';
  onRecenterReady: (fn: () => void) => void;
}) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolved, setResolved] = useState<ResolvedCampusLocation | null>(null);
  const [loadingPlace, setLoadingPlace] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      setLookupError('Google Maps could not authenticate the map key.');
      setLoadingPlace(false);
    } else if (apiStatus === APILoadingStatus.FAILED) {
      setLookupError('Unable to load Google Maps right now.');
      setLoadingPlace(false);
    }
  }, [apiStatus]);

  useEffect(() => {
    if (!placesLib) return;
    const requestKey = `campus-lookup:${retryCount}`;
    if (lastFetchedKeyRef.current === requestKey) return;
    lastFetchedKeyRef.current = requestKey;

    const currentReqId = ++requestIdRef.current;
    let cancelled = false;

    setLoadingPlace(true);
    setLookupError(null);

    const resolveLocation = async () => {
      try {
        for (const query of PLACE_QUERIES) {
          const { places } = await placesLib.Place.searchByText({
            textQuery: query,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            language: 'en',
            region: 'IN',
            maxResultCount: 1,
          });

          if (cancelled || currentReqId !== requestIdRef.current) return;

          const matched = places?.[0];
          const loc = matched?.location;
          if (loc) {
            setResolved({
              location: { lat: loc.lat(), lng: loc.lng() },
              title: matched.displayName || FOUNDATION_INFO.name.en,
              address: matched.formattedAddress || FOUNDATION_INFO.careCentreAddress.en,
              mapsUri: matched.googleMapsURI || FOUNDATION_INFO.maps.primary,
            });
            setLoadingPlace(false);
            return;
          }
        }

        if (!cancelled && currentReqId === requestIdRef.current) {
          setLookupError('Campus location could not be located on Google Maps.');
          setLoadingPlace(false);
        }
      } catch (err: unknown) {
        if (cancelled || currentReqId !== requestIdRef.current) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to load live campus coordinates from Google Maps.');
        setLoadingPlace(false);
      }
    };

    void resolveLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, retryCount]);

  const handleRecenter = useCallback(() => {
    if (!map || !resolved) return;
    map.panTo(resolved.location);
    map.setZoom(16);
    setInfoOpen(true);
  }, [map, resolved]);

  useEffect(() => {
    onRecenterReady(handleRecenter);
  }, [handleRecenter, onRecenterReady]);

  if (loadingPlace) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--brand-sage)] text-[var(--brand-navy)] gap-2.5 p-6 text-center">
        <Loader2 className="w-6 h-6 animate-spin text-[var(--brand-emerald)]" aria-hidden="true" />
        <p className="text-sm font-semibold">Loading Drishtanto Foundation Map…</p>
        <p className="font-bn text-xs text-[var(--brand-muted)]">
          তারকেশ্বর ক্যাম্পাসের গুগল ম্যাপ লোড হচ্ছে
        </p>
      </div>
    );
  }

  if (lookupError || !resolved) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--brand-sage)] text-[var(--brand-navy)] gap-3 p-6 text-center">
        <MapPin className="w-7 h-7 text-[var(--brand-emerald)]" aria-hidden="true" />
        <div className="space-y-1 max-w-sm">
          <p className="text-sm font-semibold">{lookupError || 'Interactive map unavailable.'}</p>
          <p className="text-xs text-[var(--brand-muted)]">
            Use the verified Google Maps pin buttons below or retry loading the embedded view.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setRetryCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[9px] bg-[var(--brand-navy)] hover:bg-[var(--brand-navy-deep)] text-white text-xs font-semibold transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Retry Map</span>
        </button>
      </div>
    );
  }

  return (
    <GoogleMapView
      mapId="DEMO_MAP_ID"
      defaultCenter={resolved.location}
      defaultZoom={16}
      mapTypeId={mapView}
      gestureHandling="cooperative"
      streetViewControl={false}
      mapTypeControl={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolved.location}
        title={FOUNDATION_INFO.name.en}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#28633d"
          borderColor="#123b56"
          glyphColor="#efd080"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#394d55] space-y-1.5">
            <p className="font-display font-bold text-sm text-[#123b56] leading-snug">
              {FOUNDATION_INFO.name.en}
            </p>
            <p className="font-bn text-xs font-semibold text-[#28633d]">
              দৃষ্টান্ত ফাউন্ডেশন · বৃদ্ধাশ্রম ও পুনর্বাসন কেন্দ্র
            </p>
            <p className="text-xs text-[#465966] leading-snug">{resolved.address}</p>
            <a
              href={FOUNDATION_INFO.maps.primary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#123b56] hover:text-[#28633d] underline underline-offset-2 pt-0.5"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMapView>
  );
}

export function CampusLocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [mapView, setMapView] = useState<'roadmap' | 'hybrid'>('roadmap');
  const recenterRef = useRef<(() => void) | null>(null);

  const handleRecenterReady = useCallback((fn: () => void) => {
    recenterRef.current = fn;
  }, []);

  return (
    <div className="space-y-3">
      {/* Map Controls Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--brand-sage)] border border-[var(--brand-border)]"
          role="group"
          aria-label="Map layer view"
        >
          <button
            type="button"
            onClick={() => setMapView('roadmap')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
              mapView === 'roadmap'
                ? 'bg-[var(--brand-navy)] text-white shadow-xs'
                : 'text-[var(--brand-navy)] hover:bg-white/80'
            }`}
          >
            <GoogleMapsPinIcon className="w-3.5 h-3.5" />
            <span>Map View</span>
          </button>
          <button
            type="button"
            onClick={() => setMapView('hybrid')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
              mapView === 'hybrid'
                ? 'bg-[var(--brand-navy)] text-white shadow-xs'
                : 'text-[var(--brand-navy)] hover:bg-white/80'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Satellite</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => recenterRef.current?.()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--brand-border)] bg-[var(--brand-warm-white)] hover:bg-[var(--brand-sage)] text-xs font-semibold text-[var(--brand-navy)] transition-colors"
        >
          <Compass className="w-3.5 h-3.5 text-[var(--brand-emerald)]" aria-hidden="true" />
          <span>Recenter Pin</span>
        </button>
      </div>

      {/* Explicit Height Map Container (CF2 compliance) */}
      <div className="w-full h-[320px] sm:h-[360px] rounded-[14px] overflow-hidden border border-[var(--brand-border)] bg-[var(--brand-sage)] shadow-inner">
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['places', 'marker']}
            language="en"
            region="IN"
          >
            <CampusMapInner mapView={mapView} onRecenterReady={handleRecenterReady} />
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--brand-sage)] text-[var(--brand-navy)] gap-2 p-6 text-center">
            <MapPin className="w-7 h-7 text-[var(--brand-emerald)]" aria-hidden="true" />
            <p className="text-sm font-semibold">Interactive map key pending configuration</p>
            <p className="text-xs text-[var(--brand-muted)]">
              Use the Google Maps pins below to view Mirzapur Shibtala, Tarakeswar on Google Maps.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
