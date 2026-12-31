# Alt: daily report

What changed each day, in short, for the client. Newest day first.

---

## 31 December 2026

Covers 30 and 31 December.

**Major updates**

- The redesign has started: a clickable preview of the new Alt runs from sign-in to Home and beyond.
- The preview has its own link and opens on a phone as a full-screen app; everything in it is sample data.
- The phone fixes from the test card are merged, with repairs from review (#230, #233).
- Voice calls are now answered by the same assistant as chat (#234, merged).
- Google sign-in is written and waits as a draft (#232).

**Abhimanyu: redesign, in the web preview**

- Alt's character, Pixel, was chosen: a soft black-glass shape that shows an expression for each state.
- Opening animation, then sign-in by phone number or Google, the code page and linking both to one account.
- Sixteen onboarding steps, including a city map, a picture, connecting apps and notifications.
- New Home: one card for the thing that needs a yes, with approve, edit and put aside.
- New Chats, Profile, Personal information, Alt's Memory and settings pages, in light and dark.
- Example messages from Slack, Google Calendar and Notion, and a view of jobs running in the background.
- Soft sounds and small vibrations are built in, but were reported as not heard and not felt; not fixed yet.

**Abhimanyu: design file**

- 95 pictures of today's app were set beside their designs, to plan the redesign screen by screen.
- 37 redesigned screens are in the design file in light and dark, in the order a person meets them.

**Abhimanyu: Google sign-in (#232, draft)**

- Continue with Google signs a person in and makes the account the first time.
- One page, Link your accounts, offers whichever way to sign in an account is missing.
- Two existing accounts are never merged silently; the page says so and offers ways on.
- Google sign-in to the live project was tested in a browser and worked.

**Vidyansh: phone fixes merged (#230, #233)**

- A delivered message is no longer called "not sent".
- Signing out clears every draft, so the next person never sees one.
- A chat takes its name only from its own first message.
- "Check your internet" shows only for a connection fault, not a server one.
- The mid-screen message box has a new fix in place of the earlier one.

**Vidyansh: voice calls (#234, merged)**

- A spoken request does what the same words do when typed.
- A meeting is booked directly; an email gets a card and is sent only after a tap.
- Alt says a short line while it works, when a card waits and when something fails.
- A request carries on after the caller hangs up.

**Testing**

- Preview: the live link was walked from the opening animation to Home in a browser at phone size, with no errors.
- A test build made on the laptop was installed on a phone; code sign-in works and Link your accounts appears.
- Google sign-in: 2,666 phone tests pass; 2 fail, and they failed before this work.
- Phone fixes: 2,697 of 2,697 phone tests pass.
- Voice calls: 246 database tests and 294 voice and chat tests pass.

**Open**

- The preview still needs a full check on a real phone.
- Screens after Home in the preview wait for approval, then go to the design file and the app.
- Google sign-in: Connect, Add a number and the two "already on Alt" cases are not yet tested on a phone.
- Voice calls: no real call has been made yet, and the new lines in six languages need a native speaker.
- The next build must repeat the 29 December checks, plus typing after a text-size change and sending in airplane mode.
- The large tidy-up of the server's code (#228) waits for review.

---

## 29 December 2026

Covers the night of 28 December and 29 December.

**Major updates**

- The faults from the test card were fixed and each fix was checked on the phone (#230, open).
- A new fault was found and fixed: the phone's back button stopped working after typing in a chat.
- One fix is written but not yet tried on a phone: the test-build allowance ran out until 1 January.
- The brain tests show Alt's answers and web tasks failing for lack of AI credit.

**Abhimanyu: fixes checked on the phone**

- Sign-in with no internet now names the connection instead of "Something went wrong".
- A wrong-code error no longer pushes the Verify button under the keyboard.
- Notifications and connector screens: the text scrolls above the buttons and nothing is covered.
- A long draft no longer hides the last message in a chat.
- A message that fails offline says "No connection. Your message was not sent." and returns to the box.
- The tour points at the voice button, Needs you and the tab bar again, and taps behind it are blocked.
- Home at the largest text size: the line under the greeting fits on one line.
- Home on a small screen or large display size: nothing sits under the voice button.
- A new chat takes its name from its first message, so the list is no longer all "New chat".
- A link can no longer leave a signed-in person on the waiting-list or update screens.
- The phone's back button keeps working after typing in a chat and leaving it.
- Wording: "Alt" in place of "AltSelf" on Summaries and in belief lines.

**Must be tested on the next build, whoever makes it**

- Message box: leave a chat with the keyboard open, open a chat; the box must sit at the bottom.
- Back button after typing, on a second phone and a second keyboard app as well.
- No keyboard appears by itself on any screen; typing in chat, search and sign-in still works.
- Home on a small screen and on a large display with large text.
- Offline wording, chat naming and the two screens a link could trap a person on.

**Faults still open: phone**

- A chat reopened after leaving with the keyboard up shows its message box mid-screen (fix written, not tried).
- The floating orb still covers a Revoke button on small screens until the page is scrolled.
- Not yet tested: sign-in and PIN end to end, tour steps 4 to 7, real voice, an iPhone, other phone sizes.

**Faults still open: server (Vidyansh)**

- When the AI provider fails, a message gets no reply and no error.
- The AI provider and the memory-search provider are both out of credit.
- Web tasks stop at once with "couldn't work out the next step".
- Alt's background learning after each message is failing.
- Alt says it has no tool to read Notion.
- Alt replied in Hindi to messages written in English.
- A reminder arrived a minute late with a generic notification title.
- Activity shows raw draft titles; Devices lists five phones for one account; tracing is off.

**Testing**

- Six test builds were installed and checked on a OnePlus on Android 15.
- About 60 screens were opened one by one in light and dark mode: no crash.
- A small phone and a large display with large text were simulated on the same device.
- Keyboard in a chat, ten open-and-close cycles: 7.7% of frames slow, down from 25%.
- Memory: a fact told in one chat was recalled correctly in a new chat.
- A reminder set in chat fired and sent a notification.
- Phone code checks: typecheck and lint clean; the test files for the changed screens pass.

**Open**

- #230 waits for review and merge.
- The next test build can be made from 1 January, when the allowance resets.
- AI credit needs topping up before the brain tests can be run again.

---

## 28 December 2026

Covers 26 to 28 December.

**Major updates**

- Alt answers again: three test messages were each answered in about six seconds.
- Build 1.1.0 was run through the hands-on test card on a phone; most of the card passes.
- The run found faults in voice, the chat keyboard, large text, offline wording and overlapping buttons.
- Nothing was merged in these three days.

**Abhimanyu: test card on a phone**

- Phone: a OnePlus on Android 15 with a 120 Hz screen, driven by taps and swipes from the laptop.
- Opening the app from cold took 1.1 to 1.4 seconds over three runs.
- Sign-in: short and wrong numbers are refused, a wrong code gives a plain error, the right code is accepted.
- Moving around: the three tabs, 36 rapid tab switches and Back all behaved, with no crash.
- Profile: all 24 rows open a real screen and Back returns to the same place.
- Birthday, pronouns and gender were still there after the app was fully closed and reopened.
- Summaries switches kept their state; the dark theme was the same on every screen checked.
- The seven-step tour runs to the end, and Skip works.
- The export and delete-account screens explain what happens and can be left; nothing was confirmed.
- Connectors: the list loads, and a Slack connect cancelled half-way ends with a clear message.
- Chats: send, empty send, long text, copy from the long-press menu, archive and unarchive all work.
- With no internet a message fails cleanly, and the app recovers without a restart.
- After two minutes in the background the app returned to the same chat with the draft kept.
- Sign out returns to the welcome screen, and Back does not lead back into the account.

**Faults found**

- Voice connects and listens for about four seconds, then returns to Home with no message.
- Opening and closing the keyboard in a chat is not smooth: a quarter of the frames were slow.
- At the phone's largest text size the line under the greeting on Home is cut off.
- After a return from the background the message box can sit mid-screen until it is tapped.
- With no internet, Send code says "Something went wrong" and does not name the connection.
- A message that failed offline disappears when the chat is reopened.
- The floating orb covers the Connect button on a connector's screen and the end of some rows.
- On the Notifications screen the Open settings button sits on top of its own text.
- A long draft hides the last message in the chat.
- A wrong-code error pushes the Verify button half under the keyboard.
- Each tour card takes 3 to 5 seconds to appear, and taps in that gap reach the app behind it.
- Alt replied in Hindi to messages written in English.
- Wording: one Summaries line says "AltSelf"; "What Alt believes" opens "What Alt knows".
- Devices lists five phones for one test account.

**Testing**

- Scrolling the Profile list: 741 frames, 1.5% slow.
- Keyboard in a chat, ten open-and-close cycles: 831 frames, 25% slow.
- The app's log showed no crash and no freeze across the whole run.
- Not run: PIN change, locking while typing and the last step of signing back in; they need the phone's owner.
- Not run: connecting a real account, typing emoji or Hindi, the ten-minute soak.

**Open**

- Fix the faults above, voice and the chat keyboard first.
- Finish the PIN tests and the last sign-in step by hand.
- Add credit for Gemini, and move the hosting from its trial to a paid plan.
- #228 still waits for review.
- Replace the backend's Google key, and add test numbers for more testers.

---

## 25 December 2026

Covers the daytime of 21 December to 25 December.

**Major updates**

- Release 1.1.0 is live on the client's hosting: api, worker and voice, health check passing.
- Alt can use a web browser in front of the person, with the live page shown in the chat.
- A security audit of the whole product is merged, with fixes for every serious finding.
- The Android app is about a third of its old size: 240 MB down to 77 MB.
- The app does less work per screen, so scrolling and chat are smoother.
- Alt's answers are down for now: the AI provider refuses calls, most likely for lack of credit.
- A hands-on test card is written, so the app can be checked by hand while answers are down.

**Merged**

- #219 Daily report for 21 December.
- #220 A setting for how many voice call processes stay warm on a small host.
- #221 Faster app: fewer repeated reads and fewer redraws.
- #222 A much smaller Android app.
- #223 Pictures: the real image model, and a clear reason when one fails.
- #224 The app no longer names the services Alt runs on.
- #225 Five fixes from the phone test of 21 December.
- #226 Security audit of main.
- #227 Release 1.1.0.

**Vidyansh: release 1.1.0 (#227)**

- Web tasks: Alt reads the page, picks a step, checks it, and answers in the chat.
- The live page shows in the chat with Full screen, Take control, Continue and Stop.
- What the person types while in control never reaches the model or the logs.
- Buying, sending, booking and signing in still need the person.
- Voice calls failed in production from 20 to 22 December: the voice image had no root certificates.
- The image now carries them, and a check fails the build if they go missing.
- The PIN screen always brings up the number keyboard.

**Vidyansh: security audit (#226)**

- Five areas audited: sign-in, database, model guardrails, outside services and the phone app.
- No finding let a stranger without an account read anyone's data.
- Each phone now proves itself with a secret in its keystore, not an id it sends.
- A stranger's mail can no longer steer a shared calendar or Notion write past an approval card.
- Only the phone that started connecting an account can finish it.
- Signing out ends the phone's trust, its push token and any call in progress.
- The phone keeps far less on disk; unsent messages sit in the keystore.
- Everyone enters their PIN once after updating, and older builds are asked to update.

**Vidyansh: app speed, size and fixes (#221 to #225)**

- #221: a streamed reply redraws only the message being written.
- #221: returning to the app or switching tabs no longer repeats reads that are still fresh.
- #222: one phone architecture, unused old Home removed, smaller pictures and shrunk code.
- #222: the app no longer runs on 32-bit-only phones.
- #223: a failed picture says why, and offers Try again only where it can help.
- #224: Alt and the app say "the services that help run Alt", never a company name.
- #224: the developer status screen shows its full rows to operators only.
- #225: a mini-app no longer crashes the app on Android.
- #225: Home no longer sticks on "No connection" after a refused microphone or failed call.
- #225: a PDF Alt made opens inside the app.
- #225: a reader who scrolled up stays there while an answer streams.

**Abhimanyu**

- Wrote #220 after finding why voice calls did not start on the first deployment.
- Turned on sign-up and 15 feature switches on the new database, with approval each time.
- Checked main and the live deployment on 23 December and again on 25 December.
- Wrote an eight-page test card: 43 hands-on tests in eight stations, 26 marked must pass.
- It covers sign-in, moving around, smoothness, typing, connectors, settings and interruptions.
- Tidied the working folders on the build computer into one place; nothing was deleted.

**Testing**

- #227: phone 2,616, voice 75 and contract 151 tests pass; 1,658 browser tests pass.
- #226: phone 2,396 tests pass; the scripted set of thirty attacks passes.
- #222: the release build was inspected: every native method and module is present.
- #221: a 40-part streamed reply went from 14,861 screen redraws to 3,161 in the test setup.
- Phone test of 23 December, before answers stopped: new account, calendar and mail answers, one web lookup.
- Live on 25 December: health check passes; api and worker report release 1.1.0.
- Not run yet: the test card, and release 1.1.0 on a phone beyond the checks above.

**Open**

- Add credit for the AI provider, so Alt answers again.
- Add credit for Gemini, so pictures and search by meaning work.
- Move the hosting from its trial to a paid plan before the trial credit runs out.
- Run the test card on a phone with build 1.1.0.
- Still untested on a phone: the live page's full screen, Take control, Stop, pushes and a voice call.
- #228, a tidy-up of the backend's largest files with no change in behaviour, waits for review.
- Mini-apps stay off until their page is hardened further.
- Replace the backend's Google key, and add test numbers for more testers.

---

## 21 December 2026

Covers the night of 20 December into the early hours of 21 December.

**Major updates**

- Alt's backend is deployed for the first time, on the client's own hosting account, in Singapore.
- Its health check passes from the outside: database, job runner and Google encryption.
- Almost every outside service Alt uses now sits on the client's own accounts.
- A new build of the app, pointing at the new backend, is ready to install.
- Not yet tested end to end: nobody has signed in to the app against the new backend.

**Merged**

- #216 Alt makes pictures in the chat again.
- #217 The hosted backend can receive its Google credential as a secret setting.
- #218 The phone app builds for release again.
- #215 Daily report for 19 and 20 December.

**Abhimanyu: client accounts**

- Google Cloud: encryption key service switched on, key ring and health key created in Singapore.
- Firebase: push notifications set up with the Android app registered.
- Supabase: a new, empty database in Singapore with all 97 migrations applied.
- Supabase: phone sign-in on with fixed test numbers, so testing needs no SMS service.
- Supabase: a private storage bucket and its keys.
- Composio: Gmail, Google Calendar, Slack and Notion connections, and the webhook to the backend.
- Gemini, Supermemory, Sentry, Browserbase and ElevenLabs: new keys on the client's accounts.
- Expo: build settings and the push file uploaded to the client's build project.
- The voice call service and the main AI model stay on the earlier keys for now.

**Abhimanyu: deployment**

- Created the hosting project with three services: api, worker and voice.
- Deployed current main to all three, worker first, then api, then voice.
- The public address first pointed at the wrong port and answered with an error; corrected.
- Wrote #217, since the hosting has no file to hold the Google credential.
- Found why the first release build of the app failed and fixed it as #218.
- Three of altbot's mood pictures shared a name with their animations; the stills are renamed.
- A new test now fails if two pictures would clash that way again.

**Vidyansh**

- #216: a picture the person asks for in chat is made directly, with no approval card.
- Try again on a failed picture makes it again and keeps the chat and the gallery in step.
- A picture can be remade a limited number of times; after that the app says to ask anew.

**Testing**

- #217: 65 tests pass; an encrypt and decrypt round trip against Google's key service worked.
- #218: 65 altbot and picture-name tests pass; the new test fails when a clashing pair is put back.
- Both database addresses connected with the backend's own login.
- Storage keys reached the bucket; Composio confirmed each of the four connections.
- All three services report success on the hosting; the voice service registered for calls.
- An unsigned webhook call was refused, as it should be.
- The first app build failed; the second, with the fix, finished and is the real app on the new backend.
- The finished build was checked to be the right app and version; it is not yet installed on a phone.
- Not run: the full phone suite, the backend's own tests, and any sign-in on the new setup.

**Open**

- Install the new build and sign in with a test number: the first end-to-end test.
- Connect Gmail or Calendar in the app to prove the new Composio account.
- On the client's free voice plan only the English voice works; six languages need a paid plan.
- Tester and store builds wait on the owner confirming each outside service's terms.
- Connect the code repository to the hosting so updates do not depend on one computer.
- Move the voice call service and the main AI model to the client's accounts.

---

## 20 December 2026

Covers 19 and 20 December. Abhimanyu was off on the 19th.

**Merged**

- #210 Home: living altbot, a waiting approval offered on Home, the voice screen, Needs you as a page, moods and the Writing card.
- #213 Home review fixes for #210.
- #212 Voice and cards: speech survives the silent gap, cards speak to the person.
- #214 Review fixes for #212.
- #207 Unasked writes get a card, stalled chat streams end, read-only web steps move to the check.
- #211 Daily report for 17 and 18 December.

**Abhimanyu**

- Looked into putting Alt on an iPhone. The app is already set up for iPhone builds in the cloud.
- An iPhone build needs a paid Apple Developer account and access to the Alt build project. No build made yet.
- The client website now shows the merges and the report up to 18 December.

**Vidyansh**

- Reviewed #210 and #212 and fixed what the reviews found, as #213 and #214.
- Finished #207 after three review rounds.
- Merged all six pull requests into main.

**Fixed in review: Home** (#213)

- The microphone opens only on a fresh tap, never from an old one.
- A call that fails to start says so at once instead of showing Connecting.
- Nothing moves, and nothing waiting is used up, while Home is not in front.
- In a call started over a chat request, Type opens the chat and leaves that answer going.
- The call caption keeps Alt's whole answer across its spoken parts.
- The older Profile test was repaired.

**Fixed in review: voice and cards** (#214)

- You asked for this shows only on the first action the person asked for; anything Alt added gets a neutral line.
- A spoken date needs a whole month name, so a phrase like 3 of Jane's team is not read as a date.
- The fix for speech stalling now also holds when other events arrive during the silence.

**Fixed in review: asking and web steps** (#207)

- A thanks after Alt's confirmation no longer lets a repeated write run.
- A yes never answers for a write Alt has already made.
- A web step that reads and then acts is refused with a hint to split it.

**Testing**

- No new test run was made for this report; each pull request carries its own results.
- The fixes from 18 December are still not tried on the phone.

**Open**

- Try the merged Home and voice fixes on the phone.
- Decide on the Apple Developer account for the iPhone build.
- Still open from 18 December: the 35 to 50 second wait on action requests.
- Still open from 18 December: an email and an event in one request becomes a plan, not two cards.

---

## 18 December 2026

**Merged**

- Nothing. #210 and #212 wait for review.

**Abhimanyu**

- Set the rules for a voice chat: Alt listens again after each answer, and the chat closes after 5 seconds of silence.
- Approved the listening-again screen, six mood animations and the live Writing cards for Gmail, Calendar and Notion.
- Tested the app on the phone through the evening; four test rounds were recorded and reviewed.
- Approved moving the test servers to current main, with database changes 64 to 96 applied to the hosted project.

**Vidyansh**

- No new merges today.
- To note: the hosted database now has changes 64 to 96, and #212 touches the voice service and the card builder.

**New on Home** (#210, not yet merged)

- The screen after a request: what you asked, where Alt is with it, then Alt's answer.
- Six moods on their real events: joyful, excited, working, focused, all done, no connection, something is wrong.
- A failure shows one plain line instead of technical text.
- A draft that needs your OK writes itself out on Home as a card, then shows Approve and Edit.
- Home greets by the hour, with a late-night line from eleven until four.

**Found in the recorded phone test** (27 minutes, 25 faults listed)

- The voice call closed while the card was still being written, and the card was lost.
- Only the last spoken sentence was kept as the request; an okay said while waiting replaced it.
- Alt's speech cut out part-way on every action request.
- Action requests took 35 to 50 seconds.
- The approval card showed Alt's inner reasoning, and a new event's card had no date.
- The card's editor was covered by the keyboard.

**Fixed on the phone** (#210)

- A draft now stays on Home, with its own Approve, when the call ends by itself.
- The request on screen is everything said since Alt's last answer, and it stays while Alt works.
- A card reads as its own answer: one status line, no Reply button, no second approval chip.
- The card's editor stays above the keyboard.
- A long address is drawn smaller before it is cut.
- A wait past ten seconds says Alt is still working.
- A plan made in a call stays within reach on Home after the call ends.
- The line under the greeting no longer offers booking or ordering.

**Fixed on the server** (#212, not yet merged)

- Speech no longer stalls while the brain works in silence after its first words.
- The card's reason for your own request now reads: You asked for this.
- A new event's card says its date, for example Sat 21 Nov, 11:00 AM to 12:30 PM.
- The spoken form 20th of December is read as a date.

**Testing**

- Phone, whole suite after the fixes: 2,127 of 2,128 pass.
- The one failure is the older Profile test, which also failed before today.
- #210: type check and lint clean. New tests cover each phone fix.
- Voice service: 66 of 66 pass, type check clean.
- Brain: type check clean; 259 tests that need no database pass.
- Brain tests that need the local database could not run on this computer; the pull request checks must confirm them.
- Seen working on the phone before the fixes: typed email to card to Approve, Review it, the no-connection screen, memory across calls, light theme.
- Tonight's fixes are not yet seen on the phone; the test servers are stopped.
- Correction to an earlier note: four writing-card tests were reported as passing while their file was not loading. Fixed; they run now.

**Open**

- Try tonight's fixes on the phone.
- The 35 to 50 second wait is server work: two model calls and about a hundred database steps in a row.
- The local test overstates that wait, because the laptop is far from the database.
- A request for an email and an event together becomes a plan, not two cards.
- An approved event appeared again as waiting; not yet explained.
- Whether the test emails arrived is not confirmed.
- The Needs you pill still opens the older approval screen.
- Alt floating on Profile covers part of some rows.
- Six languages still use voices the current ElevenLabs plan cannot speak with.
- Fix the older Profile test.

---

## 17 December 2026

**Merged**

- Nothing.

**Abhimanyu**

- Redesigned Home in Figma, dark and light: altbot in the middle, a greeting, a line that changes, three suggestions and a round voice button.
- Gave altbot twelve expressions, and a living rest state that blinks, breathes and glances.
- Had three animations made in Blender: resting, suggestion and greeting. One file serves dark and light.
- Designed and approved a new Home flow: greeting on open, Alt offering a waiting approval, a new Needs you page, and a listening screen.
- Had the flow built in the app. Waiting to be merged as #210.

**Vidyansh**

- No new merges today.

**New Home in the app** (#210, not yet merged)

- altbot smiles when the app opens, then rests.
- A waiting approval shows in a thought cloud; a tap opens it, Not now puts it away.
- The voice button opens the listening screen in 200 ms; Close shrinks it back.
- Needs you is a page in the Home style instead of a card deck.

**Testing**

- #210: type check and lint clean; 2,098 of 2,099 phone tests pass.
- The one failing test is an older Profile test that also fails without #210.
- First look on the test phone: the new Home layout shows correctly.
- Found on the phone: the dark background read as blue. Fixed, not yet in #210.
- Found on the phone: altbot does not move. The installed app cannot play the animation files; a new build is being made.
- Found on the phone: the screen-growing motion looked poor. Reworked, not yet seen again.

**Open**

- Finish the new app build and check the animations and the reworked motion on the phone.
- The Done button on the listening screen waits for the voice service.
- Fix the older Profile test.
- Still open from 16 December: the forgetting retest, the question block and the daily chat limit.

---

## 16 December 2026

**Merged**

- #209 Profile: plain dark background with no blue glow, and counts on Open loops and Devices.

**Abhimanyu**

- Retested forgetting by hand on the phone.
- Asked for a new Profile page: the old one was not the intended look and its dark mode read as blue. Built and merged as #209.

**Vidyansh**

- Not yet merged: an action Alt takes unasked gets a card, and a chat answer that stalls now ends.

**Testing** (the merged app)

- Forgetting, retest: Alt recalled the new test word and no longer gave back the old one. The last step, a new chat that should not know the word, is still to do.
- Finding for the developer: forgetting one item also removed about 23 of Alt's stored replies from several days.
- Sign-in on the test set-up was blocked for a while by a wrong test code. Fixed; not an app fault.

**Open**

- Finish the forgetting retest; retest the question block and the daily chat limit.
- The new Profile page has not been checked on a phone yet.

---

## 15 December 2026

**Merged**

- #206 A tidy-up of the code: clearer comments, unused code removed. No change in how the app behaves.

**Abhimanyu**

- Had the merged app built and installed on the test phone.

**Vidyansh**

- The work in #206.

**Testing** (the merged app)

- The merged app runs on the test phone with its new name, Alt, and the new Home.
- Profile: the first-level page and Personal information are in the app. Vault is not built.
- Forgetting, first look: a word that leaked before the fix was still recalled, so older leaked data was not cleaned up.

---

## 14 December 2026

**Merged**

- Nothing. No commits and no testing that day.

---

## 13 December 2026

**Merged**

- #204 Replies go to the right people, and requests that have expired are closed quietly.

**Vidyansh**

- The work in #204.

**Open**

- No hand testing yet on the merged app.

---

## 12 December 2026

**Merged**

- #203 The agent version is merged into the main app. It is not released yet.
- #202 Alt speaks first: it plans the day, drafts replies, keeps rooms up to date and learns from what it reads. Merged into the agent version, then into the main app with #203.

**Abhimanyu**

- Tested the agent version by hand on the phone.

**Vidyansh** (72 commits)

- Fixes from three more rounds of device testing and review, before the merge.
- Replies: a reply is tied to the mail it answers, and no mail gets two drafts.
- Time: a reminder fires on time, and dates in a mail are read from the mail's own date.
- Memory: what Alt knows shows plain sentences, and every line can be opened to correct or forget it.

**Open**

- The test phone still runs the older agent version. Updating it needs a database change and a new phone build.
- Retest forgetting and the daily chat limit on the merged app.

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

- By hand on the phone: 63 of 300 tests have a verdict by the end of the day.
- Passed: Alt remembers facts across chats, a corrected fact replaces the old one, and goals can be added, finished and undone from chat.
- Failed: a forgotten fact left the memory page but was still used in a new chat. The fix is in #200; it is not yet retested.
- Failed: a question Alt raises with answers to tap is never shown in the chat.
- Not as expected: the Data and Privacy screen does not mention the outside memory service.
- A bug list for the developer: 37 items. The most noticeable: buttons that show no sign of working for a few seconds, so they get tapped twice.

**Open**

- Retest forgetting and the daily chat limit with the fixes in #200.
- 237 of 300 hand tests have no verdict yet.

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
