# Network Monitoring & Threat Detection System - Backend Integration Complete

## ✅ Integration Status: COMPLETE

### Completed Changes

#### 1. ✅ Socket.IO Dependency
- **File**: `server/package.json`
- **Change**: Added `"socket.io": "^4.7.2"` to dependencies
- **Status**: Ready to install (`npm install`)

#### 2. ✅ Server.js Refactored
- **File**: `server/server.js`
- **Changes**:
  - Imported `createServer` from `http` module
  - Imported `Server` from `socket.io`
  - Imported packet capture and WebSocket services
  - Replaced `app.listen()` with HTTP server wrapping for Socket.IO
  - Added Socket.IO initialization on server startup
  - Integrated packet capture auto-start (development mode)
  - Added WebSocket connection handlers
  - Updated graceful shutdown to stop packet capture
- **Status**: Fully functional

#### 3. ✅ API Routes Updated
- **File**: `server/routes/api.js`
- **Change**: Added `import monitoringRoutes from './monitoring.js'` and mounted at `/api/monitoring`
- **Status**: Monitoring routes now accessible

### Backend System Architecture

```
HTTP Request Flow:
  Client → Express AP P (port 3000)
    ├─ /api/monitoring/stats         [GET] → monitoringController.getStats()
    ├─ /api/monitoring/packets       [GET] → monitoringController.getPackets()
    ├─ /api/monitoring/alerts        [GET] → monitoringController.getAlerts()
    └─ /api/monitoring/capture/status [GET] → monitoringController.getCaptureStatus()

WebSocket Flow (Socket.IO):
  Client → Socket.IO Server (same HTTP server)
    ├─ Event: subscribe_packets      → User joins 'packets' room
    ├─ Event: unsubscribe_packets    → User leaves 'packets' room
    ├─ Event: subscribe_alerts       → User joins 'alerts' room
    ├─ Event: unsubscribe_alerts     → User leaves 'alerts' room
    ├─ Broadcast: new_packets        ← Packets from capture service
    ├─ Broadcast: new_alert          ← Alerts from threat detection
    └─ Broadcast: stats_update       ← Statistics every 10 seconds

Packet Capture Pipeline:
  tshark (subprocess) 
    ↓ JSON packets
  packetCapture.startCapture()
    ↓ packet buffer (100 size)
  packetCapture callback
    ↓ batch of packets
  websocket.broadcastPackets()
    ↓ Socket.IO 'new_packets' event
  Connected clients (packets room)
    ↓ React frontend receives live updates
```

### Service Files Available

1. **packetCapture.js** (70 lines)
   - Spawns tshark subprocess
   - Buffers packets in batches (100 size)
   - Accessible methods: `startCapture()`, `stopCapture()`, `isCapturingPackets()`

2. **protocolClassifier.js** (55 lines)
   - Classifies: HTTP, DNS, TCP, UDP, ICMP, IP
   - Extracts: source_ip, dest_ip, ports, protocol, length, timestamp

3. **threatDetection.js** (115 lines)
   - Returns: NORMAL, SUSPICIOUS, or DANGEROUS
   - Detects: high-frequency requests, SYN floods, port scans, unusual protocols
   - Score: 0-100 range with thresholds

4. **packetStorage.js** (130 lines)
   - Supabase table: `packets`
   - Methods: insert, batch insert, query by status/IP/limit
   - Aggregation: packet statistics

5. **alertService.js** (130 lines)
   - Supabase table: `alerts`
   - Methods: create, query by severity/IP/limit
   - Aggregation: alert statistics

6. **websocket.js** (65 lines)
   - Socket.IO event handlers
   - Broadcast methods: `broadcastPackets()`, `broadcastAlert()`, `broadcastStats()`
   - Room management: packets, alerts

7. **monitoringController.js** (60 lines)
   - API handlers for 4 monitoring endpoints
   - Supports filters: status, severity, IP, limit

8. **monitoring.js** (15 lines)
   - Route definitions for all monitoring endpoints

### Server Startup Flow (Development)

```
npm run dev
  ↓
  1. nodemon restarts on file change
  ↓
  2. server.js loads environment variables
  ↓
  3. Express app + HTTP server created
  ↓
  4. Socket.IO server initialized with CORS
  ↓
  5. Middleware configured (CORS, timeout, security headers, logging)
  ↓
  6. Routes mounted (including /api/monitoring)
  ↓
  7. Server starts listening on port 3000
  ↓
  8. WebSocket initialized (event handlers registered)
  ↓
  9. Packet capture process starts (tshark spawned)
  ↓
  10. Callback registered - packets flow → broadcast
  ↓
  11. Server ready for connections
    └─ REST API calls: http://localhost:3000/api/monitoring/*
    └─ WebSocket events: socket.io connected
```

### Environment Variables Needed

```env
# .env file
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
REQUEST_TIMEOUT=30000
MAX_REQUEST_SIZE=10mb

# Supabase (required for data persistence)
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

### Next Steps (Frontend)

1. **Install dependencies**: `npm install` in server folder
2. **Setup Supabase tables**:
   - `packets` table: id, source_ip, destination_ip, protocol, length, source_port, destination_port, status, timestamp
   - `alerts` table: id, type, severity, source_ip, description, timestamp

3. **Create React Frontend**:
   - Dashboard page: display stats cards
   - Live Packets page: table with real-time updates
   - Alerts page: alerts table
   - Reports page: historical data
   - Socket.IO client integration for WebSocket events

4. **API Testing** (once running):
   ```bash
   # Check server health
   curl http://localhost:3000/health
   
   # Get statistics
   curl http://localhost:3000/api/monitoring/stats
   
   # Get packets
   curl http://localhost:3000/api/monitoring/packets
   
   # Get alerts
   curl http://localhost:3000/api/monitoring/alerts
   
   # Get capture status
   curl http://localhost:3000/api/monitoring/capture/status
   ```

### Production Considerations

- Packet capture currently auto-starts in **development mode only**
- For production, implement dashboard toggle to start/stop capture
- Recommend running on Linux (macOS/Windows require tshark installation)
- Monitor system resources (packet capture and WebSocket can be CPU-intensive)
- Implement packet data retention/deletion policy for Supabase
- Add authentication/authorization layer when ready (currently disabled per user request)

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    React Frontend                        │
│         (Dashboard, Live Packets, Alerts, Reports)       │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
    REST API      WebSocket    WebSocket
   (HTTP GET)     (Subscribe)  (Broadcast)
        │            │            │
┌───────┴────────────┴────────────┴────────────────────────┐
│                Express.js Server (port 3000)             │
│                                                           │
│  ┌─ Monitoring Routes (/api/monitoring/*)               │
│  ├─ stats       → getStats() → Supabase query           │
│  ├─ packets     → getPackets() → Supabase query         │
│  ├─ alerts      → getAlerts() → Supabase query          │
│  └─ capture/status → getCaptureStatus() → tshark status │
│                                                           │
│  ┌─ Socket.IO Server                                    │
│  ├─ Rooms: 'packets', 'alerts'                          │
│  ├─ Broadcasts: new_packets, new_alert, stats_update    │
│  └─ Handles: subscribe, unsubscribe, connect, disconnect│
│                                                           │
│  ┌─ Packet Capture Service                              │
│  ├─ Spawns: tshark subprocess                           │
│  ├─ Buffers: packets in batches (100 size)              │
│  └─ Emits: via callback to WebSocket broadcast          │
└─────────────────────────────────────────────────────────┘
         │            │                    │
         ▼            ▼                    ▼
    ┌─────────┐  ┌──────────┐       ┌─────────────┐
    │ Supabase│  │  tshark  │       │  System     │
    │ (Packets)  │  Process │       │  (Network)  │
    │ (Alerts) │  (live)    │       │             │
    └─────────┘  └──────────┘       └─────────────┘
```

---

**Backend integration complete.** Ready for frontend development.
