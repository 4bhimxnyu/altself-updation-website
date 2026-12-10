# Alt: daily report

What changed in this repository each day, in plain words, for the client. Newest day first.

**How this file is kept**

- One section per day. Each section covers all work in the repository, merged or not, and the design, testing and website work done around it.
- Each section says what was merged, what Abhimanyu changed, what Vidyansh changed, what was tested or designed where there was any, and what is still open. It describes the work, not the branch it is on.
- It is updated at the end of each working session, in its own small pull request.
- It holds no keys, phone numbers, email addresses or other personal data.

---

## 10 December 2026

**Merged**

- #195 This daily report.
- #196 The report describes the work without naming branches, as the client reads it.

**Abhimanyu**

- Started this report (#195) and reworded it for the client (#196).
- Tested the agent version by hand on a test phone; the results are under Testing.
- Decided that nothing is merged for the agent version for now. Every fault found is collected in one list for the developer and is not fixed during testing.

**Vidyansh**

- No commits today.

**Testing** (the agent version, on its own test set-up with a separate test database)

- Automated tests: 804 test files exist. 514 pass: all 47 shared files, all 221 phone app files, all 205 server files that need no database, and 37 of 39 database-rule files. One database-rule file fails a single case and one did not finish in time; both are probably caused by the hosted test database, not confirmed. 287 files need a local test database, which the test laptop cannot run, so they were not run.
- Tests by hand on the phone: 14 checks passed, 1 failed, 2 were not as expected.
- Passed: the chat answers and keeps the conversation; the history survives a server restart; a reminder is set with a receipt and Undo; calendar and mail are read with no card; a mail to someone waits on a card; Send sends it once, even when tapped twice; Don't send sends nothing; a mail can be edited before sending; an old card still sends once; a meeting with a named person is booked with an invite.
- Failed: a message sent while the phone is offline is lost with no warning. Seen twice.
- Not as expected: booking a meeting with a named person waited on a card where the test expects it to be booked at once; and the check that a request arriving in someone's mail gets a card needs one more step.
- Thirteen findings for the developer. The main ones: every Send or Don't send takes 24 to 39 seconds to confirm; the day's reply allowance ran out after 17 short messages; rewording a waiting mail leaves the old card live, so the old text can still be sent; an answer said a cancelled reminder was still set; answers show raw formatting marks in place of lists and bold; and layout faults (the voice button covers other buttons, a mail address breaks across three lines, Don't send looks like a caption).
- Every hand test for the agent version is now in one document: 300 tests with set-up steps, including 10 new tests for the fixes of 8 December.

**Website**

- The client website has a new Daily page that shows this report as a timeline, one row per day. It is live.
- The page refreshes itself from this report about every five minutes, with no new release of the website.

**Open**

- The two Home screens are now kept as two separate versions, so either can be shipped: the orb Home and the new altbot Home, which is what the app shows today. Which one the app should show is still to be decided.
- Not yet merged: a request Alt cannot do, such as ordering groceries, is declined with an offer of the nearest thing it can do, in place of being turned into a calendar event; and a short follow-up such as "send the same again" keeps the message it refers to.
- Vidyansh's fixes from device test run 6, not yet merged.
- The repository's online checks are not running, so pull requests are checked on a laptop for now. A draft pull request (#194) was opened only to try to start them for the agent version; it is not for merging.
- Hand testing of the agent version continues with the remaining action tests. Mini-apps cannot be tested until the phone has a new build, and the memory tests wait for a memory service key.
- A few hand-test results still need a look at the receiving inbox: how many copies arrived, the edited text, and the invites.

---

## 9 December 2026

**Merged**

- Nothing.

**Abhimanyu**

- No commits. The day went on testing the new altbot Home and the email flow on a phone.

**Vidyansh** (fixes from device test run 6)

- Stop works in an agent chat while the answer is still coming, and a stopped answer stays on screen, marked as cut, with what a running tool had already done.
- A chat row can be swiped to archive inside the tab pages, and a closed row no longer catches the swipe that turns the page to Home.
- Notifications: the sign-up step appears on Android 13 and later, and the screen only offers what works while push is switched off.

---

## 8 December 2026

**Merged**

- #184 The app is renamed from AltSelf to **Alt**, and the assistant that answers in a chat is **altbot**.
- #185 Home with altbot: the new mark, alive in ten states, following the real conversation.
- #188 Chat cards for every Gmail, Google Calendar, Slack and Notion request.
- #189 A Send button beside the message field that becomes Stop while Alt answers, and Alt's mark in the altbot chat's name.
- #190 Personal information: smoother birthday wheels with a tick per row.
- #191 Server support for the new cards: which guests are added, a Notion property's typed values, and a link to the provider's page.
- #193 Start-up screen: Alt's mark on the app's own light and dark backgrounds, in place of the template placeholder.

**Abhimanyu**

- All of the pull requests above.
- A separate version with the orb Home as the app's Home, the altbot Home kept in the code and switched off.
- The fix for requests Alt cannot do: see "Open" under 10 December.

**Vidyansh** (agent work)

- A routine can be set up from any chat, and only from words the person was shown or wrote themselves.
- A "yes" sets up a routine only when it answers the routine's own question.
- A routine made from one message must itself say when it repeats.
- Thinking blocks from the model no longer break a chat.

**Design** (drafts in Figma, not yet approved)

- Chat: the Stop button and the options to tap, extended from Notion to Google Calendar, Gmail and Slack, in dark and light.
- The Send button that changes into Stop while Alt is working (built and merged the same day as #189).
- A first draft of Alt in the Dynamic Island: resting, listening, working, all done, and "Needs your OK".
- A check of the ten movements of Alt's mark: all ten have Home screens in both themes; four of them have motion so far.

**Testing** (7 and 8 December)

- A short list of 41 tests to run first, before the app goes to internal testers, cut down from the 948 tests in the full test documents.
- 30 tests picked from the original design document, each with its steps. 21 of them can be run by hand on the laptop set-up now; five wait for features that are still switched off there.
- These are test documents; none of these tests had been run yet.

---

## 7 December 2026

**Merged**

- #186 Profile: Personal information screens (birthday wheels, pronouns, gender, where you live with a map), and choosing your own photo from the phone's photos.

**Abhimanyu**

- The Personal information and photo work above.
- First build of the altbot Home (merged the next day as #185) and of the rename to Alt (#184).

**Vidyansh** (agent work)

- The launch cover steps aside when the sign-in gate shows its retry screen.
