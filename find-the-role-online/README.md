# Find the Role — Online V1
Node.js 18+; no npm dependencies. Run `npm start` and open http://localhost:3000. For Render, create a Web Service from the GitHub repository, use `npm install` as build command and `npm start` as start command. Share the HTTPS URL or invite link. GitHub Pages alone cannot run the server.

3–6 players. One role holder for 3 players, two for 4–6. Blank white innocent cards. Role holders share a behavior and see teammate names. Discussion 3–5 minutes; voting 90 seconds. Correct innocent guess +1, correct role +3, wrong role but correct suspect +1. Each role holder not identified as a suspect by any innocent earns +3. Scores accumulate across rounds.

Server owns secret cards, timers and scoring. Browser polls every 1.2 seconds; no WebSocket dependency. Refresh reconnects using session storage. Rooms are in memory and expire after two hours of inactivity; restart loses rooms. No account system or production abuse protection. Host can advance phases if someone disconnects; no automatic host transfer during rounds. Optional experimental WebRTC audio uses public STUN only, no TURN; some networks will fail, and simultaneous microphone activation may cause negotiation conflicts. Use an external voice call as fallback. HTTPS required for microphone outside localhost. Browser and cross-network voice testing still required.

## V2 3D preview
Replace the files in the existing find-the-role-online directory, retaining Railway's root directory. Three.js loads from jsDelivr; the original controls remain usable if WebGL or CDN access fails. Procedural stylized avatars, orbit and first-person camera, drag to look and card animation. Idle gestures only; voice-driven animation and custom faces are not implemented. Browser rendering and real-device performance have not been verified.


## V4 menu and table gesture
- New cinematic main menu with Play, How to Play and Language views; responsive original CSS title artwork. The user's final logo can replace this temporary treatment later.
- Optional synthesized sound effects (off by default); no external music file.
- In a room, use **F** or the **☝ Gesture** button to raise an animated index finger for about two seconds. Other clients see it after polling; host can disable gestures. Cooldown is approximately 5.5 seconds.
- Original EN/FR/Arabic translations, blank innocent cards, voting, server and Three.js table preserved.
- No build step or extra dependencies. Deploy on Railway with the same Root Directory as V3.
- Upload the **contents of find-the-role-online** over the matching GitHub directory; preserve the same nesting.
- Requires internet for Three.js CDN. Audio is opt-in, lightweight synthesized tones; no copyrighted music included.

## AI practice players (new in this build)

- Open a room as host. In the lobby, click **+ Add AI player** once or twice (or more, up to six total players) to fill the seats; click an AI player's name to remove that bot before starting.
- Bots receive secret roles or blank innocent cards just like human players. They become ready automatically and submit their own votes.
- During discussion, use **Table Conversation** to type to the bots. They send brief scripted replies, including role-specific behavior, roughly every few seconds. The chat is visible to everybody in the room.
- These are **scripted practice bots**, NOT ChatGPT/Claude, not autonomous LLMs. They can follow simple behavior templates but cannot accurately understand arbitrary conversation; their votes are approximate. No API key, paid AI service, or additional npm dependency is required.
- Bots **do not hear microphone audio** and do not speak aloud. Human microphone chat still uses the existing experimental WebRTC feature.
- The bot replies have English, French and Modern Standard Arabic templates; the most recently used chat language determines the language bots use.
- Host can combine humans and AI players. The usual minimum of three and maximum of six players still apply.

## Finger gesture model

Every seated character now has separately modeled resting fingers. The F-key/on-screen gesture displays a palm, four individually modeled fingers, and a thumb; the middle finger is extended while the remaining fingers curl. This is a stylized 3D geometry upgrade; check visibility and scale on your own laptop/phone after deploying.

## Updating GitHub and Railway

This ZIP includes the whole `find-the-role-online` folder. Replace the **contents** of the matching folder in your currently deployed GitHub repository (`server.js`, `public/index.html`, `public/scene.js`, and README). Do not add another nested `find-the-role-online` directory. Keep Railway's currently working Root Directory and Port settings unchanged. Commit the new files and let Railway redeploy. Keep a backup of working V4 until the new version is confirmed.
