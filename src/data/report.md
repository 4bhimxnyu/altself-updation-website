# Alt: daily report

What changed each day, in short, for the client. Newest day first.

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
- By hand on the phone: 14 checks passed, 1 failed, 2 were not as expected.
- Failed: a message sent while offline is lost with no warning.
- Thirteen findings for the developer. The main one: Send and Don't send take 24 to 39 seconds to confirm.
- All 300 hand tests for the agent version are now in one document.

**Website**

- New Daily page on the client website. It is live and refreshes itself from this report.

**Open**

- Which Home the app should show: the orb or the new altbot Home.
- Not yet merged: declining requests Alt cannot do, and Vidyansh's fixes from device testing.
- The repository's online checks are not running; pull requests are checked on a laptop.
- Hand testing of the agent version continues.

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
