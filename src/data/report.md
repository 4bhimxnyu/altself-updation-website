# Alt: daily report

What changed in this repository each day, in plain words, for the client. Newest day first.

**How this file is kept**

- One section per day. Each section covers every branch, not only `main`.
- Each section says what was merged into `main`, what Abhimanyu changed, what Vidyansh changed, and what is still open.
- It is updated at the end of each working session, in its own small pull request.
- It records changes to this repository only. It holds no keys, phone numbers, email addresses or other personal data.

---

## 10 December 2026

**Merged**

- Nothing yet today.

**Abhimanyu**

- Started this daily report.

**Vidyansh**

- No commits yet today.

**Open**

- Two Home screens are ready, so either can be shipped: the orb Home and the new altbot Home, which is what the app shows today. Which one the app should show is still to be decided.
- Not yet a pull request: a request Alt cannot do, such as ordering groceries, is declined with an offer of the nearest thing it can do, in place of being turned into a calendar event; and a short follow-up such as "send the same again" keeps the message it refers to.
- Vidyansh: fixes from device test run 6, not yet merged.

---

## 9 December 2026

**Merged**

- Nothing.

**Abhimanyu**

- No commits. The day went on testing the new altbot Home and the email flow on a phone.

**Vidyansh**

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
- The orb Home as the app's Home, with the altbot Home kept in the code and switched off.
- Work on requests Alt cannot do: see "Open" under 10 December.

**Vidyansh**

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

**Vidyansh**

- The launch cover steps aside when the sign-in gate shows its retry screen.
