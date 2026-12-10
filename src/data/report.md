# Alt: daily report

What changed in this repository each day, in plain words, for the client. Newest day first.

**How this file is kept**

- One section per day. Each section covers all work in the repository, merged or not.
- Each section says what was merged, what Abhimanyu changed, what Vidyansh changed, and what is still open. It describes the work, not the branch it is on.
- It is updated at the end of each working session, in its own small pull request.
- It records changes to this repository only. It holds no keys, phone numbers, email addresses or other personal data.

---

## 10 December 2026

**Merged**

- #195 This daily report.

**Abhimanyu**

- Started this report (#195, merged).

**Vidyansh**

- No commits yet today.

**Open**

- The two Home screens are now kept as two separate versions, so either can be shipped: the orb Home and the new altbot Home, which is what the app shows today. Which one the app should show is still to be decided.
- Not yet merged: a request Alt cannot do, such as ordering groceries, is declined with an offer of the nearest thing it can do, in place of being turned into a calendar event; and a short follow-up such as "send the same again" keeps the message it refers to.
- Vidyansh's fixes from device test run 6, not yet merged.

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

---

## 7 December 2026

**Merged**

- #186 Profile: Personal information screens (birthday wheels, pronouns, gender, where you live with a map), and choosing your own photo from the phone's photos.

**Abhimanyu**

- The Personal information and photo work above.
- First build of the altbot Home (merged the next day as #185) and of the rename to Alt (#184).

**Vidyansh** (agent work)

- The launch cover steps aside when the sign-in gate shows its retry screen.
