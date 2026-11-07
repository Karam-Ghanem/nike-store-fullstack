'use client'
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import { Spinner, Text, Box } from '@chakra-ui/react'
import toast from 'react-hot-toast'

// @ts-expect-error: TypeScript does not recognize _getIconUrl as it is a private property
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapUpdater({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, 13);
    }, [center, map]);
    return null;
}

// 📌 [إضافة حديثة]: مكون داخلي لالتقاط نقرات المستخدم على الخريطة لتحديث الإحداثيات والعنوان عند اختيار مكان جديد للتوصيل
function LocationClickHandler({ onPositionChange }: { onPositionChange: (lat: number, lng: number) => void }) {
    useMapEvents({
        click(currentLocation) {
            const { lat, lng } = currentLocation.latlng
            onPositionChange(lat, lng);
        },
    });
    return null;
}

const MapComponent = ({ position, textAddress, setAddressText, setPosition }: { position: [number, number], textAddress: string, setAddressText: (addressText: string) => void, setPosition: (position: [number, number]) => void }) => {


    const [loading, setLoading] = useState(true);



    // 📌 [إضافة حديثة]: دالة لجلب العنوان النصي المفصل من Nominatim API المجاني باستخدام خطوط الطول والعرض
    const fetchAddress = async (lat: number, lng: number) => {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=ar`
            );
            const data = await response.json();
            if (data && data.display_name) {
                setAddressText(data.display_name); // حفظ العنوان النصي الكامل
            } else {
                setAddressText('Detailed address not found');
                toast.error('Detailed address not found')
            }
        } catch {
            setAddressText('Error fetching address');
            toast.error('Error fetching address')
        }
    };

    useEffect(() => {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    setPosition([latitude, longitude]);
                    setLoading(false);
                },
                () => {
                    setLoading(false); // في حال الرفض نتوقف عن التحميل فقط ونترك الموقع الافتراضي
                },
                { enableHighAccuracy: true }
            );
        }
    }, []);

    // 📌 [إضافة حديثة]: useEffect مراقب للإحداثيات؛ كلما تغيرت الـ position (سواء افتراضية أو موقع مستخدم أو نقرة)، يجلب العنوان تلقائياً بطريقة سليمة لا تسبب تحذيرات
    const positionRef = useRef<[number, number]>(position);

    useEffect(() => {
        positionRef.current = position;
        fetchAddress(positionRef.current[0], positionRef.current[1]);
    }, [position]);

    // 📌 [إضافة حديثة]: دالة مسؤولة عن تحديث الإحداثيات عند نقر المستخدم على الخريطة
    const handlePositionChange = (lat: number, lng: number) => {
        setPosition([lat, lng]);
    };

    if (loading) {
        return <Text><Spinner size={'md'} /> Loading Your Location...</Text>;
    }

    return (
        <>
            <MapContainer
                center={position}
                zoom={13}
                scrollWheelZoom={false}
                style={{ height: "400px", width: "100%", borderRadius: "10px", zIndex: '0' }}
            >
                <MapUpdater center={position} />

                {/* 📌 [إضافة حديثة]: تفعيل مستشعر النقرات داخل حاوية الخريطة */}
                <LocationClickHandler onPositionChange={handlePositionChange} />

                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                    <Popup>
                        Delivery Location 📍
                    </Popup>
                </Marker>
            </MapContainer>

            {/* 📌 [إضافة حديثة]: تصميم صندوق نصي باستخدام Chakra UI لعرض العنوان النصي بوضوح تحت الخريطة */}
            <Box mt={3} p={3} borderWidth="1px" borderRadius="lg" bg="gray.50">
                <Text fontSize="sm" fontWeight="bold" color="gray.700">The Specified Delivery Address :</Text>
                <Text fontSize="md" color="teal.600">{textAddress}</Text>
            </Box>
        </>
    )
}

export default MapComponent;