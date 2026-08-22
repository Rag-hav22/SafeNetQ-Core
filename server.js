const mqtt = require('mqtt');
const WebSocket = require('ws');
const http = require('http');

const server = http.createServer();
const wss = new WebSocket.Server({ server });

const mqttClient = mqtt.connect('mqtts://YOUR_HIVEMQ_CLUSTER_URL:8883', {
    username: 'YOUR_USERNAME', 
    password: 'YOUR_PASSWORD'
});

mqttClient.on('connect', () => {
    console.log('Successfully connected to HiveMQ Cloud.');
    mqttClient.subscribe('safenetq/telemetry');
});

mqttClient.on('message', (topic, message) => {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(message.toString());
        }
    });
});

server.listen(8080, () => {
    console.log('Middleware WebSocket stream active on port 8080.');
});