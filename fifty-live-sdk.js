class FiftyLiveSDK {
  constructor(options) {
    this.serverUrl = options.serverUrl;
    this.ws = null;
    this.roomId = null;
    this.user = null;
  }

  connect() {
    this.ws = new WebSocket(this.serverUrl);

    this.ws.onopen = () => {
      console.log("[FiftyLiveSDK] Connected");
    };

    this.ws.onmessage = (event) => {
      console.log("[FiftyLiveSDK] Message:", event.data);
    };

    this.ws.onclose = () => {
      console.log("[FiftyLiveSDK] Disconnected");
    };
  }

  joinRoom(roomId, user) {
    this.roomId = roomId;
    this.user = user;

    this.ws.send(JSON.stringify({
      type: "join",
      roomId,
      user
    }));
  }

  sendMessage(message) {
    if (!this.ws) return;

    this.ws.send(JSON.stringify({
      type: "chat",
      roomId: this.roomId,
      user: this.user,
      message,
      timestamp: Date.now()
    }));
  }

  leaveRoom() {
    if (!this.ws) return;

    this.ws.send(JSON.stringify({
      type: "leave",
      roomId: this.roomId,
      user: this.user
    }));
  }
}

if (typeof module !== "undefined") {
  module.exports = FiftyLiveSDK;
}
