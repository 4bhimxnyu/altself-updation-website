# Alt: daily report

What changed each day, in short, for the client. Newest day first.

---

## 11 December 2026

**Merged**

- Nothing into the main app. Three pull requests were merged into the agent version (below).

**Abhimanyu**

- Tested the agent version's new memory by hand on a phone.

**Vidyansh** (the agent version, 41 commits)

- #200 Fixes from device testing: Stop, memory and Forget, and no daily limit on chatting.
- #199 The agent version now carries the main app's latest work (#188 to #193), under the names Alt and altbot.
- #201 Leaving a chat keeps Alt's answer; only Stop cuts it.
- Not yet merged: Alt acts without being asked. It plans the day, drafts and chases, and its work reaches the lock screen, widgets and push.
- Not yet merged: Alt learns how the person writes and what they do, and drafts use it.
- Not yet merged: three rounds of fixes to notices, to what Alt learns, and to whose calendar events are recorded.
- Gmail and Calendar are also checked on a timer as a safety net.

**Testing** (the agent version)

- By hand on the phone: 50 of 300 tests have a verdict.
- Passed: Alt remembers facts across chats, and a corrected fact replaces the old one.
- Failed: a forgotten fact left the memory page but was still used in a new chat. The fix is in #200; it is not yet retested.
- Not as expected: the Data and Privacy screen does not mention the outside memory service.
- A bug list for the developer: 29 bugs, four of them top priority.

**Open**

- Retest forgetting and the daily chat limit with the fixes in #200.
- 250 of 300 hand tests have no verdict yet.

---

## 10 December 2026

**Merged**

- #195 This daily report.
- #196 The report no longer names branches.

**Abhimanyu**

- Started this report.
- Tested the agent version by hand on a phone.
- Nothing is merged for the agent version for now; faults go into one list for the developer.

**Vidyansh**

- No commits today.

**Testing** (the agent version)

- Automated: 514 of 804 test files pass. 287 need a local test database and were not run.
- By hand on the phone: 38 of 300 tests have a verdict. One failed, a few were not as expected, the rest passed.
- Failed: a message sent while offline is lost with no warning.
- Passed in the evening run: approval for a request found in someone else's mail, approval after a server restart, sealed messages, the web search limit, routines by yes and no, and the agent chat's off switch.
- Seventeen findings for the developer. The main ones: Send and Don't send take 24 to 39 seconds to confirm, and the background worker stops when its database link drops.
- All 300 hand tests for the agent version are now in one document.

**Design** (draft in Figma, not yet approved)

- Answer cards for the chat, so a question from Alt can be answered with a tap.

**Website**

- New Daily page on the client website. It is live and refreshes itself from this report.

**Open**

- Which Home the app should show: the orb or the new altbot Home.
- Not yet merged: declining requests Alt cannot do, and Vidyansh's fixes from device testing.
- The repository's online checks are not running; pull requests are checked on a laptop.
- Hand testing of the agent version continues: 262 of 300 tests have no verdict yet.

---

## 9 December 2026

**Merged**

- Nothing.

**Abhimanyu**

- Tested the new altbot Home and the email flow on a phone.

**Vidyansh** (fixes from device testing)

- Stop works while an answer is still coming, and the stopped answer stays on screen.
- A chat row can be swiped to archive inside the tab pages.
- The notifications step appears on Android 13 and later.

---

## 8 December 2026

**Merged**

- #184 The app is renamed **Alt**; the assistant in a chat is **altbot**.
- #185 Home with altbot: the new living mark.
- #188 Chat cards for every Gmail, Calendar, Slack and Notion request.
- #189 A Send button that becomes Stop while Alt answers.
- #190 Smoother birthday wheels on Personal information.
- #191 Server support for the new cards.
- #193 Alt's mark on the start-up screen.

**Abhimanyu**

- All of the pull requests above.
- A separate version with the orb Home.

**Vidyansh** (agent work)

- A routine can be set up from any chat, only from words the person saw or wrote.
- Thinking blocks from the model no longer break a chat.

**Design** (drafts in Figma, not yet approved)

- Stop button and tap options in chat, for Calendar, Gmail and Slack.
- First draft of Alt in the Dynamic Island.
- All ten movements of Alt's mark have Home screens; four have motion.

**Testing** (test documents, not yet run)

- A short list of 41 tests to run first, cut from 948.
- 30 tests picked from the original design document.

---

## 7 December 2026

**Merged**

- #186 Personal information screens and your own photo on Profile.

**Abhimanyu**

- First build of the altbot Home and of the rename to Alt.

**Vidyansh** (agent work)

- The launch cover steps aside when sign-in shows its retry screen.
