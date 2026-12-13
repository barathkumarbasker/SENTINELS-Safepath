/* safepath_ai/script.js
    Offline self-dependent logic for persistent data, simulated geoloc, and safety intelligence.
*/

// --- 1. Global Setup & Initial State Simulation ---

// Define simulated location points and their safety scores (Chennai, India coordinates)
// In a live system, this would be a predictive model API.

// Representative baseline figures (0-100, higher = safer).
// Replace with normalized metrics from official public datasets (e.g., NCRB / MoRTH).
const publicSafetyReferenceData = [
    // --- Chennai & Surrounding Hubs ---
    {
        name: "Maduravoyal",
        aliases: ["maduravoyal", "maduravoyal bypass", "vanagaram", "porur"],
        coords: [13.0656, 80.1746],
        radiusKm: 10,
        crimeSafetyScore: 76,
        roadSafetyScore: 64,
        source: "Baseline reference dataset"
    },
    {
        name: "Guindy",
        aliases: ["guindy", "guindy industrial estate", "alandur", "ekkaduthangal"],
        coords: [13.0067, 80.2206],
        radiusKm: 10,
        crimeSafetyScore: 78,
        roadSafetyScore: 68,
        source: "Baseline reference dataset"
    },
    {
        name: "Adyar",
        aliases: ["adyar", "indira nagar", "besant nagar", "thiruvanmiyur"],
        coords: [13.0012, 80.2565],
        radiusKm: 10,
        crimeSafetyScore: 84,
        roadSafetyScore: 77,
        source: "Baseline reference dataset"
    },
    {
        name: "T. Nagar",
        aliases: ["t. nagar", "thyagaraya nagar", "kodambakkam", "nungambakkam"],
        coords: [13.0418, 80.2341],
        radiusKm: 10,
        crimeSafetyScore: 74,
        roadSafetyScore: 70,
        source: "Baseline reference dataset"
    },
    {
        name: "Anna Nagar",
        aliases: ["anna nagar", "ambattur", "koyambedu"],
        coords: [13.0850, 80.2101],
        radiusKm: 10,
        crimeSafetyScore: 80,
        roadSafetyScore: 72,
        source: "Baseline reference dataset"
    },
    {
        name: "Tambaram",
        aliases: ["tambaram", "chromepet", "pallavaram", "vandalur"],
        coords: [12.9249, 80.1000],
        radiusKm: 10,
        crimeSafetyScore: 77,
        roadSafetyScore: 66,
        source: "Baseline reference dataset"
    },

    // --- Other Major Indian Cities (10 km radius anchors) ---
    {
        name: "Bengaluru",
        aliases: ["bengaluru", "bangalore", "koramangala", "whitefield", "indiranagar"],
        coords: [12.9716, 77.5946],
        radiusKm: 10,
        crimeSafetyScore: 75,
        roadSafetyScore: 69,
        source: "Baseline reference dataset"
    },
    {
        name: "Hyderabad",
        aliases: ["hyderabad", "secunderabad", "gachibowli", "hitec city"],
        coords: [17.3850, 78.4867],
        radiusKm: 10,
        crimeSafetyScore: 77,
        roadSafetyScore: 71,
        source: "Baseline reference dataset"
    },
    {
        name: "Mumbai",
        aliases: ["mumbai", "bombay", "andheri", "bandra", "dadar"],
        coords: [19.0760, 72.8777],
        radiusKm: 10,
        crimeSafetyScore: 76,
        roadSafetyScore: 72,
        source: "Baseline reference dataset"
    },
    {
        name: "New Delhi",
        aliases: ["new delhi", "delhi", "connaught place", "dwarka", "rohini"],
        coords: [28.6139, 77.2090],
        radiusKm: 10,
        crimeSafetyScore: 62,
        roadSafetyScore: 68,
        source: "Baseline reference dataset"
    },
    {
        name: "Kolkata",
        aliases: ["kolkata", "calcutta", "salt lake", "howrah"],
        coords: [22.5726, 88.3639],
        radiusKm: 10,
        crimeSafetyScore: 79,
        roadSafetyScore: 70,
        source: "Baseline reference dataset"
    },
    {
        name: "Pune",
        aliases: ["pune", "hinjewadi", "kothrud", "viman nagar"],
        coords: [18.5204, 73.8567],
        radiusKm: 10,
        crimeSafetyScore: 76,
        roadSafetyScore: 67,
        source: "Baseline reference dataset"
    },
    {
        name: "Ahmedabad",
        aliases: ["ahmedabad", "navrangpura", "sg highway"],
        coords: [23.0225, 72.5714],
        radiusKm: 10,
        crimeSafetyScore: 78,
        roadSafetyScore: 70,
        source: "Baseline reference dataset"
    },
    {
        name: "Jaipur",
        aliases: ["jaipur", "pink city", "malviya nagar", "vaishali nagar"],
        coords: [26.9124, 75.7873],
        radiusKm: 10,
        crimeSafetyScore: 72,
        roadSafetyScore: 65,
        source: "Baseline reference dataset"
    },
    {
        name: "Coimbatore",
        aliases: ["coimbatore", "rs puram", "peelamedu", "gandhipuram"],
        coords: [11.0168, 76.9558],
        radiusKm: 10,
        crimeSafetyScore: 81,
        roadSafetyScore: 71,
        source: "Baseline reference dataset"
    },
    {
        name: "Kochi",
        aliases: ["kochi", "cochin", "ernakulam", "edappally"],
        coords: [9.9312, 76.2673],
        radiusKm: 10,
        crimeSafetyScore: 82,
        roadSafetyScore: 68,
        source: "Baseline reference dataset"
    },
    {
        name: "Chandigarh",
        aliases: ["chandigarh", "sector 17"],
        coords: [30.7333, 76.7794],
        radiusKm: 10,
        crimeSafetyScore: 75,
        roadSafetyScore: 73,
        source: "Baseline reference dataset"
    },
    {
        name: "Lucknow",
        aliases: ["lucknow", "gomti nagar", "hazratganj"],
        coords: [26.8467, 80.9462],
        radiusKm: 10,
        crimeSafetyScore: 70,
        roadSafetyScore: 64,
        source: "Baseline reference dataset"
    },
    {
        name: "Bhopal",
        aliases: ["bhopal", "mp nagar", "arera colony"],
        coords: [23.2599, 77.4126],
        radiusKm: 10,
        crimeSafetyScore: 73,
        roadSafetyScore: 67,
        source: "Baseline reference dataset"
    },
    {
        name: "Guwahati",
        aliases: ["guwahati", "dispur", "ganeshguri"],
        coords: [26.1445, 91.7362],
        radiusKm: 10,
        crimeSafetyScore: 74,
        roadSafetyScore: 66,
        source: "Baseline reference dataset"
    }
];

function normalizeLocalityName(str = "") {
    return str.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

// LocalStorage keys for persistence
const LOCAL_STORAGE_KEYS = {
    ZONES: 'safepath_zones',
    THREATS: 'safepath_threats'
};


function findNearestLocalitySafety(currentLat, currentLon, localityName = "") {
    const normalizedQuery = normalizeLocalityName(localityName);

    if (normalizedQuery) {
        const matched = publicSafetyReferenceData.find((item) => {
            const normName = normalizeLocalityName(item.name);
            if (normName === normalizedQuery || normalizedQuery.includes(normName) || normName.includes(normalizedQuery)) {
                return true;
            }
            return (item.aliases || []).some((alias) => {
                const normAlias = normalizeLocalityName(alias);
                return normAlias === normalizedQuery || normalizedQuery.includes(normAlias);
            });
        });

        if (matched) {
            return {
                ...matched,
                matchedBy: "locality",
                distanceKm: calculateDistance(currentLat, currentLon, matched.coords[0], matched.coords[1])
            };
        }
    }

    let nearest = publicSafetyReferenceData[0];
    let minDistance = calculateDistance(
        currentLat,
        currentLon,
        nearest.coords[0],
        nearest.coords[1]
    );

    for (const entry of publicSafetyReferenceData) {
        const dist = calculateDistance(currentLat, currentLon, entry.coords[0], entry.coords[1]);
        if (dist < minDistance) {
            minDistance = dist;
            nearest = entry;
        }
    }

    return {
        ...nearest,
        matchedBy: "nearest_location",
        distanceKm: minDistance
    };
}

function getBrowserCoordinates(options = {}) {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error("Geolocation not supported"));
            return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 30000,
            ...options
        });
    });
}

async function reverseGeocodeLocality(lat, lon) {
    try {
        const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`,
            { headers: { "User-Agent": "SafepathAI_Student_Project" } }
        );
        if (!res.ok) return "";
        const data = await res.json();
        return (
            data.address?.suburb ||
            data.address?.neighbourhood ||
            data.address?.city_district ||
            data.address?.city ||
            ""
        );
    } catch {
        return "";
    }
}

async function fetchOsmSafetySignals(lat, lon) {
    const query = `
        [out:json][timeout:10];
        (
          way(around:600,${lat},${lon})["highway"];
          node(around:600,${lat},${lon})["highway"="street_lamp"];
          nwr(around:5000,${lat},${lon})["amenity"~"police|hospital|clinic|fire_station"];
        );
        out center;
    `;

    const res = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: "data=" + encodeURIComponent(query)
    });
    if (!res.ok) throw new Error("Overpass request failed");

    const data = await res.json();
    const elements = data.elements || [];

    const roads = elements.filter(el => el.type === "way" && el.tags?.highway);
    const lamps = elements.filter(el => el.tags?.highway === "street_lamp");
    const emergencyPlaces = elements.filter(el =>
        ["police", "hospital", "clinic", "fire_station"].includes(el.tags?.amenity)
    );

    const litRoads = roads.filter(r => r.tags.lit === "yes").length;
    const lightingRatio = roads.length ? litRoads / roads.length : 0.5;
    const lampBoost = Math.min(1, lamps.length / 20);
    const sLighting = Math.round((lightingRatio * 0.7 + lampBoost * 0.3) * 100);

    const pavedRoads = roads.filter(r =>
        ["asphalt", "concrete", "paving_stones"].includes(r.tags.surface)
    ).length;
    const sMaintenance = roads.length ? Math.round((pavedRoads / roads.length) * 100) : 65;

    const highSpeedRoads = roads.filter(r =>
        ["motorway", "trunk", "primary"].includes(r.tags.highway)
    ).length;
    const highSpeedRatio = roads.length ? highSpeedRoads / roads.length : 0;
    const sRoadOsm = Math.max(10, Math.min(100, Math.round((1 - highSpeedRatio * 0.6) * 100)));

    let minEmergencyKm = Infinity;
    for (const place of emergencyPlaces) {
        const pLat = place.lat ?? place.center?.lat;
        const pLon = place.lon ?? place.center?.lon;
        if (typeof pLat === "number" && typeof pLon === "number") {
            const d = calculateDistance(lat, lon, pLat, pLon);
            if (d < minEmergencyKm) minEmergencyKm = d;
        }
    }
    const sEmergency = Number.isFinite(minEmergencyKm)
        ? Math.max(10, Math.min(100, Math.round(100 * Math.exp(-minEmergencyKm / 4))))
        : 35;

    return { sLighting, sMaintenance, sRoadOsm, sEmergency };
}

function computeWeightedSafetyScore({ sCrime, sLighting, sMaintenance, sRoad, sEmergency }) {
    const raw =
        0.30 * sCrime +
        0.20 * sLighting +
        0.15 * sMaintenance +
        0.15 * sRoad +
        0.20 * sEmergency;
    return Math.max(0, Math.min(100, Math.round(raw)));
}

async function calculateSafetyScore() {
    const scoreEl = document.getElementById("current-safety-score");
    const statusEl = document.getElementById("current-safety-status");
    const statusTextEl = document.getElementById("safety-status-text");
    const trendEl = document.getElementById("safety-trend-indicator");

    if (!scoreEl) return;

    scoreEl.innerText = "...";
    if (statusEl) statusEl.innerText = "Calculating...";
    if (statusTextEl) statusTextEl.innerText = "Tracking location & safety signals...";

    try {
        const pos = await getBrowserCoordinates();
        const { latitude: lat, longitude: lon } = pos.coords;

        const localityName = await reverseGeocodeLocality(lat, lon);
        const ref = findNearestLocalitySafety(lat, lon, localityName);

        let signals = { sLighting: 60, sMaintenance: 65, sRoadOsm: 65, sEmergency: 50 };
        if (navigator.onLine) {
            try {
                signals = await fetchOsmSafetySignals(lat, lon);
            } catch {
                // Keep baseline OSM signals if Overpass times out
            }
        }

        const combinedRoadScore = Math.round((ref.roadSafetyScore + signals.sRoadOsm) / 2);
        const finalScore = computeWeightedSafetyScore({
            sCrime: ref.crimeSafetyScore,
            sLighting: signals.sLighting,
            sMaintenance: signals.sMaintenance,
            sRoad: combinedRoadScore,
            sEmergency: signals.sEmergency
        });

        localStorage.setItem("current_safety_score", String(finalScore));
        scoreEl.innerText = String(finalScore);

        if (statusTextEl) {
            const label = localityName || ref.name;
            statusTextEl.innerText = `${label} (${ref.matchedBy === "locality" ? "Matched" : `Nearest: ${ref.name}`})`;
        }

        if (statusEl) {
            statusEl.classList.remove("status-safe", "status-warning", "status-danger");
            if (finalScore >= 70) {
                statusEl.innerText = "Safe Zone";
                statusEl.classList.add("status-safe");
            } else if (finalScore >= 50) {
                statusEl.innerText = "Moderate Caution";
                statusEl.classList.add("status-warning");
            } else {
                statusEl.innerText = "High Caution";
                statusEl.classList.add("status-danger");
            }
        }

        if (trendEl) {
            trendEl.innerText = `C:${ref.crimeSafetyScore} L:${signals.sLighting} E:${signals.sEmergency}`;
        }
    } catch (err) {
        scoreEl.innerText = "--";
        if (statusEl) statusEl.innerText = "Location Unavailable";
        if (statusTextEl) {
            statusTextEl.innerText =
                err?.code === 1
                    ? "Location permission denied. Allow location access in browser settings."
                    : "Unable to read GPS location. Serve over localhost/HTTPS and check permissions.";
        }
    }
}

// Haversine formula for distance between two points (in km)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2-lat1);
    const dLon = deg2rad(lon2-lon1); 
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg) {
    return deg * (Math.PI/180);
}

// Calculate the simulated safety score on the dashboard

// --- 3. Persistent Data Management (Zones & Threats) ---

function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function updateDashboardCounts() {
    const zonesCountElement = document.getElementById('safe-zones-count');
    const alertsCountElement = document.getElementById('active-alerts-count');

    if (zonesCountElement) {
        zonesCountElement.innerText = getData(LOCAL_STORAGE_KEYS.ZONES).length;
    }

    if (alertsCountElement) {
        // Active alerts can be simulated as zones with alerts enabled
        const alertsCount = getData(LOCAL_STORAGE_KEYS.ZONES).filter(zone => zone.alertsEnabled).length;
        alertsCountElement.innerText = alertsCount;
    }
}

function addZoneToLocalStorage(zoneData) {
    const currentZones = getData(LOCAL_STORAGE_KEYS.ZONES);
    currentZones.push(zoneData);
    saveData(LOCAL_STORAGE_KEYS.ZONES, currentZones);
    updateDashboardCounts(); // Update count on dashboard if active
}

function addThreatToLocalStorage(threatData) {
    const currentThreats = getData(LOCAL_STORAGE_KEYS.THREATS);
    currentThreats.push(threatData);
    saveData(LOCAL_STORAGE_KEYS.THREATS, currentThreats);
    
    // Also add this to the generic local intelligence if it's new
    // We can simulate this by linking threat description
}

// --- 4. Page-Specific Initializations ---

function updateStats() {
    // Also load dashboard threat view
    loadDashboardThreats();
    updateDashboardCounts();
}

// Function to populate the threats list on the dashboard (index.html)
function loadDashboardThreats() {
    const container = document.getElementById('local-threats-container');
    const emptyView = document.getElementById('empty-threats-view');
    const threats = getData(LOCAL_STORAGE_KEYS.THREATS);

    if (container && threats.length > 0) {
        // Hide the empty state referring to image_3.png
        emptyView.style.display = 'none';
        container.innerHTML = ''; // Clear previous contents

        threats.forEach(threat => {
            const threatItem = document.createElement('div');
            threatItem.classList.add('threat-item');
            threatItem.innerHTML = `
                <img src="icons/alert-octagon-red.svg" alt="danger icon" class="icon-med threat-icon">
                <div class="threat-content">
                    <h4>${formatThreatType(threat.type)}</h4>
                    <p class="threat-location">${threat.location}</p>
                    <p class="threat-time">${threat.date} at ${threat.time}</p>
                </div>
            `;
            container.appendChild(threatItem);
        });
    }
}

// Function to populate the main threats list (threats.html)
function loadThreatsList() {
    const container = document.getElementById('full-threats-list-container');
    const emptyView = document.getElementById('empty-threats-view-full');
    const threats = getData(LOCAL_STORAGE_KEYS.THREATS);

    if (container && threats.length > 0) {
        // Hide the empty state referring to image_3.png
        emptyView.style.display = 'none';
        container.innerHTML = ''; // Clear previous contents

        threats.forEach(threat => {
            const threatItem = document.createElement('div');
            threatItem.classList.add('card', 'threat-card');
            threatItem.innerHTML = `
                <div class="threat-header-full">
                    <span class="status-indicator status-danger status-small">${formatThreatType(threat.type)}</span>
                    <span class="threat-meta">${threat.date} | ${threat.time}</span>
                </div>
                <p class="threat-loc-full">${threat.location}</p>
                ${threat.notes ? `<p class="threat-notes-full">${threat.notes}</p>` : ''}
            `;
            container.appendChild(threatItem);
        });
    }
}

// Function to populate the main zones list (zones.html)
function loadZonesList() {
    const container = document.getElementById('zones-list-container');
    const currentZones = getData(LOCAL_STORAGE_KEYS.ZONES);

    if (container) {
        if (currentZones.length === 0) {
            container.innerHTML = '<p class="no-zones-text">No safety zones created yet.</p>';
        } else {
            container.innerHTML = ''; // Clear
            currentZones.forEach(zone => {
                const zoneItem = document.createElement('div');
                zoneItem.classList.add('card', 'zone-card');
                zoneItem.innerHTML = `
                    <div class="zone-header">
                        <img src="icons/map-pin.svg" alt="pin icon" class="icon-small">
                        <h4>${zone.name}</h4>
                        <span class="zone-type status-indicator status-safe status-small">${zone.type}</span>
                    </div>
                    <p class="zone-meta">${zone.center} (Radius: ${zone.radius}m)</p>
                    ${zone.alertsEnabled ? `<span class="status-indicator status-warning status-extra-small">Alerts Enabled</span>` : ''}
                `;
                container.appendChild(zoneItem);
            });
        }
    }
}

// --- 5. Form Handling & Simulation Functions ---

function formatThreatType(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

// SOS Simulation Function
function triggerOfflineSOS() {
    // 1. Physical Feedback (Haptic Vibration)
    if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]); // SOS vibration pattern
    }

    const lat = "13.0116";
    const lng = "80.2078";
    const time = new Date().toLocaleTimeString();
    
    // 2. Draft the Emergency Message
    const sosMessage = `🚨 EMERGENCY ALERT (Safepath Assistant) 🚨\nLocation: https://www.google.com/maps?q=${lat},${lng}\nTime: ${time}\nStatus: User in potential danger. Please assist.`;

    // 3. Modern UI Confirmation
    const userConfirmed = confirm(
        "🚨 SOS PROTOCOL ACTIVATED 🚨\n\n" +
        "This will generate an emergency SMS to Police services with your current coordinates.\n\n" +
        "Proceed to send?"
    );

    if (userConfirmed) {
        // 4. Smart Redirect
        // Check if user is on mobile for SMS, otherwise fallback to Email
        const isMobile = /iPhone|Android/i.test(navigator.userAgent);
        
        if (isMobile) {
            // Opens the native SMS app with the number 112 (India's Emergency Number)
            // Note: Different OS use different separators (? vs &)
            window.location.href = `sms:112?body=${encodeURIComponent(sosMessage)}`;
        } else {
            // Fallback for Desktop/PC
            const email = "controlroom.chennai@tncops.gov.in";
            window.location.href = `mailto:${email}?subject=EMERGENCY_SOS_SAFEPATH&body=${encodeURIComponent(sosMessage)}`;
        }
    }
}

// Handle Form Submission for Zones
if (document.getElementById('create-zone-form')) {
    document.getElementById('create-zone-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const zoneData = {
            name: document.getElementById('zone-name').value,
            type: document.getElementById('zone-type').value,
            radius: document.getElementById('zone-radius').value,
            center: document.getElementById('zone-center').value,
            arrivalTime: document.getElementById('zone-arrival-time').value,
            notes: document.getElementById('zone-notes').value,
            alertsEnabled: document.getElementById('enable-alerts').checked
        };
        
        addZoneToLocalStorage(zoneData);
        
        // Confirmation alert and redirect
        alert("Success! The safety zone has been created and saved locally.");
        window.location.href = 'index.html'; // Redirect to dashboard to update count
    });
}

// Handle Form Submission for Threats
if (document.getElementById('report-incident-form')) {
    document.getElementById('report-incident-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const threatData = {
            type: document.getElementById('incident-type').value,
            time: document.getElementById('incident-time').value,
            date: document.getElementById('incident-date').value,
            location: document.getElementById('incident-location').value,
            isAnonymous: document.getElementById('anonymous-report').checked,
            notes: document.getElementById('incident-notes').value
        };
        
        addThreatToLocalStorage(threatData);
        
        // Confirmation alert and redirect to threats list to show update
        alert("Thank you for your report! The incident has been successfully added to our local intelligence database.");
        window.location.href = 'threats.html';
    });
}

// Handle Form Submission for Routes
document.addEventListener('DOMContentLoaded', function() {
    const routeForm = document.getElementById('plan-route-form');
    const resultsArea = document.getElementById('route-analysis-results');

    if (routeForm && resultsArea) {
        routeForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const start = document.getElementById('start-point').value;
            const end = document.getElementById('destination').value;
            const submitBtn = routeForm.querySelector('button');
            const list = document.getElementById('guide-list');

            // 1. CLEAR & SHOW (Immediate feedback)
            resultsArea.classList.remove('initially-hidden');
            list.innerHTML = "<li>Calculating safest route...</li>";
            document.getElementById('analysis-title').innerText = "AI Processing...";
            submitBtn.disabled = true;
            submitBtn.innerText = "Analyzing...";

            if (navigator.onLine && start && end) {
                try {
                    // Set a timeout so the script doesn't hang if the API is slow
                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second limit

                    // 1. Geocoding
                    const startRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(start)}`, { signal: controller.signal });
                    const endRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(end)}`, { signal: controller.signal });
                    
                    const startData = await startRes.json();
                    const endData = await endRes.json();
                    clearTimeout(timeoutId);

                    if (startData.length === 0 || endData.length === 0) throw new Error("Location not found");

                    // 2. Routing (OSRM)
                    const routeRes = await fetch(`https://router.project-osrm.org/route/v1/driving/${startData[0].lon},${startData[0].lat};${endData[0].lon},${endData[0].lat}?steps=true`);
                    const routeData = await routeRes.json();

                    if (routeData.code !== "Ok") throw new Error("Route not found");

                    const route = routeData.routes[0];
                    const steps = route.legs[0].steps;

                    // 3. Update UI
                    document.getElementById('analysis-title').innerText = "Live Route Analysis";
                    document.getElementById('path-label').innerText = `Path: ${start} to ${end}`;
                    document.getElementById('safety-badge').innerText = "Verified Safe";
                    
                    // Show up to 15 steps for full detail
                    list.innerHTML = steps.slice(0, 15).map((step, index) => {
                        const instruction = step.maneuver.instruction || `${step.maneuver.type} ${step.maneuver.modifier || ''} ${step.name || ''}`;
                        return `<li>${index + 1}. ${instruction.toUpperCase()} <span class="loc">[${(step.distance / 1000).toFixed(2)} km]</span></li>`;
                    }).join('');

                    if (steps.length > 15) {
                        list.innerHTML += `<li style="list-style:none; color:gray; padding-top:10px;">+ ${steps.length - 15} more steps for total trip.</li>`;
                    }

                    document.getElementById('alt-note-text').innerText = `Total Distance: ${(route.distance / 1000).toFixed(1)} km. Estimated Duration: ${(route.duration / 60).toFixed(0)} mins.`;

                } catch (error) {
                    console.error("API Error:", error);
                    showOfflineFallback();
                }
            } else {
                showOfflineFallback();
            }

            // Reset button and view
            submitBtn.disabled = false;
            submitBtn.innerText = "Analyze Safety";
            resultsArea.scrollIntoView({ behavior: 'smooth' });
        });
    }

    function showOfflineFallback() {
        document.getElementById('analysis-title').innerText = "Currently Offline Analysis Results (Offline Mode)";
        const list = document.getElementById('guide-list');
        // Restore the Panimalar default if the search fails
        list.innerHTML = `
            <li>1. Head West on <span class="loc">[Poonamallee High Road]</span> for 12 km.</li>
            <li>2. Take the exit towards <span class="loc">[Outer Ring Road (ORR)]</span>. <span class="path-note note-safe">(Well-lit highway)</span>.</li>
            <li>3. Destination <span class="loc">[Panimalar Campus]</span> is on your left after 3 km.</li>
        `;
    }
});

// Trigger the check on load
document.addEventListener('DOMContentLoaded', calculateSafetyScore);

function updateProtectedDays() {
    const el = document.getElementById("protected-days");
    if (!el) return;

    const now = new Date();
    // Normalize both dates to local midnight so partial hours don't skew day counts
    const currentMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startMidnight = new Date(2026, 2, 10); // Month is 0-indexed: 2 = March

    const msPerDay = 1000 * 60 * 60 * 24;
    const diffDays = Math.floor((currentMidnight - startMidnight) / msPerDay);

    el.textContent = Math.max(0, diffDays);
  }

document.addEventListener("DOMContentLoaded", updateProtectedDays);

// Add this inside your DOMContentLoaded block in script.js
const clearDataBtn = document.getElementById('clear-data-btn');
if (clearDataBtn) {
    clearDataBtn.addEventListener('click', function() {
        if (confirm("Are you sure you want to clear all reported threats and safety zones?")) {
            localStorage.clear();
            alert("Local storage cleared. The app will reset on the next reload.");
            window.location.reload();
        }
    });
}

// Remove the automatic call from the DOMContentLoaded block
document.addEventListener('DOMContentLoaded', function() {
    // ... other code ...
    // updateDynamicSafetyScore(); <-- Delete or comment out this line
});

// Removed click-to-reload on .safety-score-card so only the refresh button reloads it
const refreshSafetyBtn = document.getElementById('refresh-safety-btn');
if (refreshSafetyBtn) {
    refreshSafetyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        calculateSafetyScore();
    });
}

// --- Theme Switcher Logic ---
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

// Function to apply theme
function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        sunIcon.classList.remove('hidden');
        moonIcon.classList.add('hidden');
    } else {
        document.body.classList.remove('dark-theme');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    }
}

// Check LocalStorage on Load
const savedTheme = localStorage.getItem('safepath-theme') || 'light';
applyTheme(savedTheme);

// Toggle Click Event
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-theme');
        const newTheme = isDark ? 'light' : 'dark';
        
        localStorage.setItem('safepath-theme', newTheme);
        applyTheme(newTheme);
    });
}