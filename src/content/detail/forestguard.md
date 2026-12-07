## The Problem & Solution

**The Problem:** Illegal logging keeps happening, and every incident takes more forest with it. Losing forest damages the ecosystem and adds to global warming and drought. The places it happens are deep in the forest, hard to reach and out of phone signal, so checking them depends on officers on foot. There are too few of them to cover the area, so inspections are slow and miss a lot.

**The Solution:** **ForestGuard** listens to the forest for chainsaws. Solar-powered sensor nodes run an AI model on the device itself that tells a chainsaw apart from background noise, speech and rain. When a node hears a chainsaw, it sends an alert over LoRa, which needs no phone signal, to a gateway up to about 2 km away. The gateway passes the alert to forest officers on LINE and logs it in a Google Sheet, with the confidence and which node heard it.

---

## Key Features

**On-device AI**

- Recognises four kinds of sound: chainsaw, background noise, speech, and weather such as heavy rain.
- **97.09% accuracy** on test data the model never saw in training (weighted F1 score 0.98).
- Raises an alert only when it is more than 80% sure the sound is a chainsaw.

**Sensor node**

- Runs the AI sound classifier on an Arduino Nano 33 BLE Sense.
- A LoRa Ra-02 (SX1278) radio sends each alert to the gateway.
- A solar panel and charge controller keep a 12 V 35 Ah battery topped up, so the node runs on its own in the forest.

**Gateway and alerts**

- An ESP32-WROOM-32 with its own LoRa Ra-02 receives alerts and forwards them over Wi-Fi.
- The LINE Messaging API notifies officers straight away: chainsaw detected, confidence, which node, and when.
- Every alert is also logged in a Google Sheet.

**Field tests**

- Detects chainsaw sounds as quiet as 60 dB.
- Node and gateway stay in contact up to about 2 km apart.

---

## Preview

<table>
  <tr>
    <td>
      <b>Node</b><br/>
      <img src="images/forestguard/node.png" alt="ForestGuard sensor node: solar panel on a pole above a box holding the battery, charge controller, exhaust fan, Arduino Nano 33 BLE Sense and LoRa radio" />
    </td>
  </tr>
  <tr>
    <td>
      <b>Gateway</b><br/>
      <img src="images/forestguard/gateway.png" alt="ForestGuard gateway: a box with an antenna holding the ESP32-WROOM-32 and LoRa Ra-02 radio" />
    </td>
  </tr>
  <tr>
    <td>
      <b>LINE alerts + Google Sheet log</b><br/>
      <img src="images/forestguard/dashboard.png" alt="Chainsaw alerts with confidence, board and time, logged in a Google Sheet and sent as LINE messages" />
    </td>
  </tr>
  <tr>
    <td>
      <b>Model test result</b><br/>
      <img src="images/forestguard/matrix.png" alt="Model test result: 97.09% accuracy and a confusion matrix for background, chainsaw, speech and weather" />
    </td>
  </tr>
</table>
