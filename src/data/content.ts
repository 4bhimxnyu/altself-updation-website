// Everything the site shows lives in this file.
// To post an update: add an entry at the top of `updates` and change `lastUpdated`.

export const lastUpdated = '2 January 2027';

export const links = {
  repo: 'https://github.com/reckless-sherixx/AltSelf/tree/agent-stack',
  figma: 'https://www.figma.com/design/ueaRLJon5LQXiV3BboFAG5/alt-self',
};

export const figures = [
  { value: '4 of 5', label: 'stages built' },
  { value: '4 of 4', label: 'connectors working' },
  { value: '207', label: 'pull requests merged' },
  { value: '~5,000', label: 'automated test cases' },
  { value: '948', label: 'written manual tests' },
];

// kind: app | backend | design | testing
export const updates = [
  {
    date: '2 Jan',
    kind: 'backend',
    title: 'Release 1.3.1: calls go on while Alt works',
    body: 'A call carries on while Alt is busy with a task, and the server has enough database connections.',
    state: 'Merged',
  },
  {
    date: '1 Jan',
    kind: 'backend',
    title: 'Release 1.3.0: buying in the browser',
    body: 'Alt can go through a shop in the browser, with a card at each step that may order. The person types the card, PIN or bank code themselves; Alt types nothing there. The app moves to 1.3.0. Not yet tested with a real order or payment.',
    state: 'Merged',
  },
  {
    date: '1 Jan',
    kind: 'backend',
    title: 'Release 1.2.6: no message sent twice',
    body: 'Finished jobs are closed when a new release goes out, and no message is sent twice.',
    state: 'Merged',
  },
  {
    date: '1 Jan',
    kind: 'backend',
    title: 'Release 1.2.5: the language follows the newest message',
    body: 'Old answers in another language no longer decide which language Alt replies in.',
    state: 'Merged',
  },
  {
    date: '1 Jan',
    kind: 'backend',
    title: 'Release 1.2.4: no order without a yes',
    body: 'A safety fix for web tasks. Where Alt cannot read a shop’s order button, it now waits for the person’s yes before pressing it. Not yet tested with a real order on a real shop.',
    state: 'Merged',
  },
  {
    date: '1 Jan',
    kind: 'backend',
    title: 'Release 1.2.3: Alt answers in the language of the newest message',
    body: 'Alt now replies in the language the person last wrote in. Earlier it could answer in Hindi to a message written in English.',
    state: 'Merged',
  },
  {
    date: '1 Jan',
    kind: 'backend',
    title: 'Release 1.2.2: calls without long silences',
    body: 'Calls no longer go quiet for long stretches, a cab request opens the ride app, and Alt asks for approval less often when none is needed. The phone app moves to version 1.2.0.',
    state: 'Merged',
  },
  {
    date: '31 Dec',
    kind: 'backend',
    title: 'Release 1.2.1: call and look-up fixes, faster replies',
    body: 'Fixes for calls and look-ups, faster replies, and Alt can cancel a meeting. Google sign-in is included but switched off for now.',
    state: 'Merged',
  },
  {
    date: '31 Dec',
    kind: 'backend',
    title: 'Release 1.2.0: look-ups that start at once, Google Meet',
    body: 'Look-ups start at once, meetings can use Google Meet, links in the chat can be tapped, and chats cost less to run.',
    state: 'Merged',
  },
  {
    date: '31 Dec',
    kind: 'design',
    title: 'The new Alt, as a clickable preview',
    body: 'The app is being redesigned from the first screen on. A web preview opens on a phone as a full-screen app and runs from the opening animation through sign-in and sixteen onboarding steps to Home, Chats and Profile, in light and dark. Everything in it is sample data. 37 of the screens are in the design file. The screens after Home wait for approval, and nothing from the redesign is in the phone app yet.',
    state: 'In progress',
  },
  {
    date: '31 Dec',
    kind: 'backend',
    title: 'Voice calls are answered by the same assistant as chat',
    body: 'A spoken request now does what the same words do when typed. A meeting is booked directly; an email gets a card and is sent only after a tap. Alt says a short line while it works and when something fails, and a request carries on after the caller hangs up. Not yet tried on a real call.',
    state: 'Merged',
  },
  {
    date: '31 Dec',
    kind: 'app',
    title: 'Fixes from the phone test are merged',
    body: 'Clearer wording with no internet, nothing covered by buttons or the keyboard, chats named from their first message, and a back button that keeps working after typing. A review added more repairs, and signing out now clears every draft. The next build must be checked on a phone.',
    state: 'Merged',
  },
  {
    date: '31 Dec',
    kind: 'app',
    title: 'Sign in with Google',
    body: 'Continue with Google signs a person in and makes the account the first time. One page, Link your accounts, offers whichever way to sign in is missing. Two existing accounts are never merged silently. Linking is not yet tested on a phone.',
    state: 'Merged, switched off',
  },
  {
    date: '29 Dec',
    kind: 'testing',
    title: 'Six test builds, each fix checked on a phone',
    body: 'The faults from the test card were fixed and checked on an Android phone, and about 60 screens were opened in light and dark with no crash. Slow frames when the keyboard opens in a chat fell from 25% to 7.7%. Some server faults are still open, such as a message that gets no reply when the AI provider fails.',
    state: 'Tested',
  },
  {
    date: '28 Dec',
    kind: 'testing',
    title: 'Build 1.1.0 run through the hands-on test card on a phone',
    body: 'The new build was checked on an Android phone, station by station: sign-in, moving around, smoothness, chats, connectors, settings and interruptions. Most of the card passes, and Alt answers again in about six seconds. Faults found: a voice call ends after a few seconds with no message, the keyboard in a chat is not smooth, text is cut off on Home at the largest text size, and the floating orb covers some buttons. The PIN tests and the last sign-in step still need doing by hand.',
    state: 'Tested, faults logged',
  },
  {
    date: '25 Dec',
    kind: 'backend',
    title: 'Release 1.1.0 is live',
    body: 'The server now runs release 1.1.0 with its health check passing. Alt can use a web browser in front of the person, with the live page shown in the chat and controls to take over or stop. Buying, sending, booking and signing in still need the person. Voice calls, which failed in production for two days, have their cause fixed.',
    state: 'Live',
  },
  {
    date: '25 Dec',
    kind: 'backend',
    title: 'A security audit of the whole product',
    body: 'Sign-in, the database, the model guardrails, outside services and the phone app were audited, and every serious finding is fixed. No finding let a stranger without an account read anyone’s data. Each phone now proves itself with a secret kept in its keystore, and signing out ends that phone’s trust.',
    state: 'Merged',
  },
  {
    date: '25 Dec',
    kind: 'app',
    title: 'A smaller and smoother app',
    body: 'The Android app is about a third of its old size, 240 MB down to 77 MB. The app repeats fewer reads and redraws far less while Alt writes a reply, so scrolling and chat are smoother.',
    state: 'Merged',
  },
  {
    date: '21 Dec',
    kind: 'backend',
    title: 'Alt’s server is live on the client’s own accounts',
    body: 'The server was deployed for the first time, in Singapore, and its health check passes: database, job runner and encryption. The database, storage, sign-in and almost every outside service now sit on the client’s accounts. A new build of the app runs on a phone against it: sign-in, chat with Alt and connecting an email account all worked. Voice calls do not start yet, because the hosting trial gives the voice service too little memory; a fix is in review.',
    state: 'Server ready',
  },
  {
    date: '21 Dec',
    kind: 'app',
    title: 'The phone app builds for release again',
    body: 'A release build of the phone app was failing because three altbot pictures shared names with their animations. They are renamed and the build packs again.',
    state: 'Merged',
  },
  {
    date: '21 Dec',
    kind: 'backend',
    title: 'A step towards the hosted deployment',
    body: 'The server can now read its cloud key service sign-in from the host’s own secret store, which the hosting needs. Checked against the real key service.',
    state: 'Merged',
  },
  {
    date: '20 Dec',
    kind: 'app',
    title: 'Alt makes pictures in the chat again',
    body: 'Ask for a picture in a chat and it appears there, with Try again if it fails. The same daily limits and checks apply as before. Not yet tried on the phone.',
    state: 'Merged',
  },
  {
    date: '20 Dec',
    kind: 'backend',
    title: 'Three fixes from the phone check',
    body: 'Alt asks with a card before setting a reminder nobody asked for, the Send button no longer sticks on Stop, and a request to only read a web page gets a card. The new Home and the voice fixes were merged the same day.',
    state: 'Merged',
  },
  {
    date: '18 Dec',
    kind: 'testing',
    title: 'Recorded phone test: 25 faults found, the main ones fixed',
    body: 'A 27 minute test on the phone was recorded and reviewed. The voice call no longer loses a draft when it closes, the request on screen keeps everything that was said, and the card editor stays above the keyboard. Phone tests: 2,127 of 2,128 pass. The fixes are not yet tried on the phone, and action requests still take 35 to 50 seconds.',
    state: 'In progress',
  },
  {
    date: '18 Dec',
    kind: 'backend',
    title: 'Speech no longer stalls while Alt works, and cards read plainly',
    body: 'Alt went quiet part-way through every action request; that is fixed in the voice service. The approval card now says You asked for this in place of inner reasoning, and a new event shows its date. Merged together with its review fixes.',
    state: 'Merged',
  },
  {
    date: '18 Dec',
    kind: 'app',
    title: 'Drafts write themselves out on Home, and altbot shows six moods',
    body: 'An email, event or note that needs your OK is written out on Home as a card, then shows Approve and Edit. altbot shows joyful, excited, working, focused, all done, no connection and something is wrong on their real events.',
    state: 'Merged',
  },
  {
    date: '17 Dec',
    kind: 'app',
    title: 'New Home built: a living altbot, and Alt offers what is waiting',
    body: 'altbot smiles when the app opens and then rests. A waiting approval shows in a thought cloud, the voice button opens a listening screen, and Needs you is a simple page. First look on the test phone showed the layout; the animations are still to be checked there.',
    state: 'Merged',
  },
  {
    date: '17 Dec',
    kind: 'design',
    title: 'Home redesigned, with three altbot animations',
    body: 'Home is redrawn in dark and light with twelve altbot expressions. Three animations were made in Blender: resting, suggestion and greeting.',
    state: 'Built',
  },
  {
    date: '16 Dec',
    kind: 'app',
    title: 'Profile in dark mode is plain, not blue',
    body: 'Dark screens no longer have the blue glow behind them, and Profile shows how many open loops and signed-in devices there are. Not yet checked on a phone.',
    state: 'Merged',
  },
  {
    date: '15 Dec',
    kind: 'backend',
    title: 'A tidy-up of the code',
    body: 'Unused code and old notes were removed across the app and the server. Nothing changes in how the app behaves, and all the automated tests still pass.',
    state: 'Merged',
  },
  {
    date: '13 Dec',
    kind: 'backend',
    title: 'Replies go to the right people',
    body: 'A reply goes to the sender unless Alt is told otherwise, never to a whole mailing list, and never to someone who was not on the mail. Requests that had already expired close quietly.',
    state: 'Merged',
  },
  {
    date: '12 Dec',
    kind: 'backend',
    title: 'The agent version is merged into the main app',
    body: 'The agent that runs every chat, with the fixes from phone testing, is now part of the main app. It is not released yet; we are testing right now.',
    state: 'Merged',
  },
  {
    date: '12 Dec',
    kind: 'app',
    title: 'Alt speaks first',
    body: 'Alt can start the conversation, plan the day, draft and chase replies, and learn how the person writes. Its work also reaches the lock screen and widgets.',
    state: 'Merged',
  },
  {
    date: '11 Dec',
    kind: 'app',
    title: 'Leaving a chat keeps Alt’s answer',
    body: 'Alt finishes its answer when you leave the chat; only Stop cuts it. This is in the agent version, which we are testing right now.',
    state: 'Merged',
  },
  {
    date: '11 Dec',
    kind: 'backend',
    title: 'Fixes from testing on a phone',
    body: 'A stopped answer stays on screen, Forget removes a fact everywhere, and chatting has no daily limit. In the agent version; the retest is still to come.',
    state: 'Merged',
  },
  {
    date: '11 Dec',
    kind: 'backend',
    title: 'The agent version has the newest app work',
    body: 'It now carries the chat cards, the Send button that becomes Stop, and the names Alt and altbot.',
    state: 'Merged',
  },
  {
    date: '10 Dec',
    kind: 'testing',
    title: 'A daily report of what changed',
    body: 'Each day now has a plain record of what was merged, what each person worked on and what is still open. It is on the Daily page.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'app',
    title: 'Alt’s mark on the start-up screen',
    body: 'When the app opens it shows Alt’s mark on the app’s own light or dark background, in place of a blank grey page. It arrives with the next build.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'app',
    title: 'One Send button that becomes Stop',
    body: 'The chat has one clear Send button that turns into Stop while Alt is answering, and the altbot chat shows Alt’s own mark beside its name.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'app',
    title: 'A card in the chat for every request',
    body: 'Every Gmail, Google Calendar, Slack and Notion action Alt proposes appears in the chat as its own card. It can be approved or edited in place, and it shows when it is working, stopped or done.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'backend',
    title: 'Approval cards show more of what will change',
    body: 'A card marks which guests are being added, shows a Notion value before and after, and can open the real Calendar event or Notion page.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'app',
    title: 'Birthday, pronouns, gender and where you live',
    body: 'On Personal information you can set your birthday with scroll wheels, choose pronouns and gender from a list, and set where you live with a map.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'testing',
    title: 'Two fixes from testing on a real phone',
    body: 'On the next brain, a chat that had stopped answering works again, and a routine can now be set up from any chat. Both are being retested on the phone.',
    state: 'Fixed',
  },
  {
    date: '8 Dec',
    kind: 'app',
    title: 'The app becomes Alt, and you chat with altbot',
    body: 'The app is called Alt everywhere, and the assistant that answers in a chat is called altbot. The name under the app icon changes with the next build.',
    state: 'Merged',
  },
  {
    date: '8 Dec',
    kind: 'app',
    title: 'A living mark on Home',
    body: 'Home has a new mark, altbot, that listens, works and answers as you speak or type. Some of its work panels show sample content for now.',
    state: 'Merged',
  },
  {
    date: '7 Dec',
    kind: 'backend',
    title: 'The next brain now carries the newest app work',
    body: 'The new sign-in, the launch screen, the Profile page and the PIN rule now sit on the agent-stack branch beside the next brain. One fix came with it: if the app cannot reach its server at launch, it shows Try again and no longer stays on the launch animation. A check on a phone follows.',
    state: 'Merged',
  },
  {
    date: '7 Dec',
    kind: 'app',
    title: 'Personal information and your own photo on Profile',
    body: 'You can add your name, details about yourself and your own photo. For now they are kept on the phone; saving them to the account comes next.',
    state: 'Merged',
  },
  {
    date: '7 Dec',
    kind: 'backend',
    title: 'A second brain for voice is being implemented',
    body: 'Voice and chat share one brain today, so a spoken question waits behind the same work as a typed one. A separate fast brain for voice removes that delay.',
    state: 'In progress',
  },
  {
    date: '7 Dec',
    kind: 'testing',
    title: 'Testing is running on a real phone',
    body: 'Every test is checked twice: on the screen, and in the server’s own record of what it did. Mail, calendar and Notion actions have been approved, run and verified on real accounts.',
    state: 'In progress',
  },
  {
    date: '4 Dec',
    kind: 'app',
    title: 'New landing page, loading screen and sign-in',
    body: 'The app opens on a loading screen, the mark and name rise out of the way, and the number and code screens are redrawn. Dark and light.',
    state: 'In the app',
  },
  {
    date: '4 Dec',
    kind: 'app',
    title: 'Profile page with Change PIN and a slimmer theme switch',
    body: 'Account details, devices and the PIN sit in one place. Each row in “What AltSelf believes” now says what it is about.',
    state: 'In the app',
  },
  {
    date: '4 Dec',
    kind: 'backend',
    title: 'A 4-digit PIN is ready on the server',
    body: 'The server accepts a shorter PIN. Its screens follow from design.',
    state: 'Server ready',
  },
  {
    date: '3 Dec',
    kind: 'app',
    title: 'A minimal Chats tab',
    body: 'All and Unread, swipe to archive, hold for a look inside, and a plus for a new chat. Pull up past the newest message to check for anything new.',
    state: 'In the app',
  },
  {
    date: '3 Dec',
    kind: 'backend',
    title: 'Safer PIN rules',
    body: 'Five wrong PINs lock for 5 minutes, not 15, and a PIN can be changed only from a trusted phone.',
    state: 'In the app',
  },
  {
    date: '1 Dec',
    kind: 'app',
    title: 'Nothing typed offline is lost',
    body: 'A message typed with no connection keeps its place and is sent once when the network returns.',
    state: 'In the app',
  },
  {
    date: '29 Nov',
    kind: 'backend',
    title: 'A month of one person’s life, replayed through the brain',
    body: 'The proof run plays a simulated month through the new agent with every switch on and checks the result against known right answers. 17 of its 18 checks passed; the last was never reached.',
    state: 'Built',
  },
  {
    date: '29 Nov',
    kind: 'app',
    title: 'A calmer chat screen',
    body: 'A text field with a plus menu, a status bubble while AltSelf works, and a field that follows the keyboard.',
    state: 'In the app',
  },
  {
    date: '28 Nov',
    kind: 'backend',
    title: 'The next brain: an agent that uses tools, with long-term memory',
    body: 'The chat becomes an agent that can read mail and files and act in one step, under the same approval rule. It lives on the agent-stack branch and is moving into testing.',
    state: 'Built',
  },
  {
    date: '28 Nov',
    kind: 'testing',
    title: 'Fixes that came out of testing',
    body: 'A denied approval now closes its request. A new event with no time is asked about, not drafted at a time nobody chose. Layouts hold at the phone’s largest font size.',
    state: 'Fixed',
  },
  {
    date: '27 Nov',
    kind: 'app',
    title: 'New voice screen, a first-time tour and swipe between tabs',
    body: 'Words appear as they are heard, a tour introduces the app with a Skip button, and the app got a speed pass that cut its bundle by 47%.',
    state: 'In the app',
  },
  {
    date: '26 Nov',
    kind: 'backend',
    title: 'Better recall',
    body: 'Beliefs are linked to the people they are about, and search works by meaning, so AltSelf finds the right thing to remember.',
    state: 'In the app',
  },
];

export const stages = [
  { name: 'Reads, notices, drafts', built: true },
  { name: 'Acts after approval, then checks', built: true },
  { name: 'Learns and earns trust', built: true },
  { name: 'Chats with people, pictures, invites', built: true },
  { name: 'Web and launch', built: false },
];

export const capabilities = [
  ['A phone app with Home, Chats and Profile', 'Built, on a real phone'],
  ['Reads Gmail, Calendar, Slack and Notion', 'Working'],
  ['A model of you that you can see and correct', 'Built'],
  ['Open loops: what is still waiting', 'Built'],
  ['Acts only after approval, exactly once, then checks', 'Built and tested'],
  ['Voice in English, Hindi, Hinglish and four more languages', 'Built; second brain being added'],
  ['Learns from results and earns narrow permissions', 'Built, in testing'],
  ['Chats between people, invites, blocking, reporting', 'Built, in testing'],
  ['Pictures made on request', 'Built, in testing'],
  ['Encryption per person, export and deletion with a receipt', 'Built'],
];

export const architecture = {
  entry: [
    {
      id: 'phone',
      name: 'Phone app',
      on: 'Expo (React Native), Android first',
      does: 'Home, Chats and Profile. It signs the person in, then reads and writes everything through the Brain API.',
    },
    {
      id: 'voice',
      name: 'Voice worker',
      on: 'LiveKit and ElevenLabs',
      does: 'Hears the person, knows when they have finished, and speaks the brain’s reply. It holds no prompts and no model keys.',
    },
  ],
  brain: [
    {
      id: 'api',
      name: 'Brain API',
      on: 'Node, hosted on Railway',
      does: 'Checks the person’s token, serves the screens, takes messages and corrections, runs the approval flow and streams replies.',
    },
    {
      id: 'worker',
      name: 'Brain worker',
      on: 'The same code, in worker mode',
      does: 'Background jobs: reading the connected accounts, timers, running and verifying actions, summaries, push and deletion.',
    },
    {
      id: 'gateway',
      name: 'Model gateway',
      on: 'Inside the API and the worker',
      does: 'The only code that calls a model. It checks every output, removes secrets and keeps cost within daily budgets.',
    },
  ],
  services: [
    {
      id: 'db',
      name: 'Database',
      on: 'Supabase Postgres',
      does: 'All state, search and the job queue, with each person’s content encrypted.',
    },
    {
      id: 'keys',
      name: 'Keys',
      on: 'Google Cloud KMS',
      does: 'One encryption key per person.',
    },
    {
      id: 'hub',
      name: 'Connector hub',
      on: 'Composio',
      does: 'Holds every connector token and makes the calls to Gmail, Calendar, Slack and Notion. AltSelf stores only account ids.',
    },
    {
      id: 'models',
      name: 'Models',
      on: 'Anthropic for text, Gemini for pictures',
      does: 'Models suggest. Plain code decides what is sent, deleted or approved.',
    },
    {
      id: 'push',
      name: 'Push',
      on: 'Firebase',
      does: 'Notifications that carry only an id and a count. The app fetches the content itself.',
    },
  ],
};

export const protection = [
  ['One key per person', 'Each person has their own encryption key.'],
  ['Sealed content', 'Messages, drafts and what AltSelf learns are encrypted.'],
  ['Walls between people', 'The database blocks any read across two people.'],
  ['Export and delete', 'Take everything out, or delete it and get a receipt.'],
];

export const connectors = [
  ['Gmail', 'New mail, about every two minutes', 'Reply in a thread, follow-up, answer an invite'],
  ['Google Calendar', 'Every change, as it happens', 'Create an event, move it, change attendees'],
  ['Slack', 'Mentions', 'Post a message'],
  ['Notion', 'Pages, by last edit', 'Add to a page, update a property'],
];

export const screens = [
  { src: '/screens/d1.png', name: 'Landing page', mode: 'Dark' },
  { src: '/screens/l1.png', name: 'Landing page', mode: 'Light' },
  { src: '/screens/d2.png', name: 'Sign-in choices', mode: 'Dark' },
  { src: '/screens/l2.png', name: 'Sign-in choices', mode: 'Light' },
  { src: '/screens/d3.png', name: 'Phone number', mode: 'Dark' },
  { src: '/screens/l3.png', name: 'Phone number', mode: 'Light' },
  { src: '/screens/d4.png', name: 'Home', mode: 'Dark' },
  { src: '/screens/l4.png', name: 'Home', mode: 'Light' },
];

// step: 1 drawn in Figma, 2 approved, 3 built in the app, 4 measured on a phone
export const figmaUpdates = [
  { name: 'Redesign: sign in, linking and onboarding', note: 'Screens 01 to 27, dark and light', step: 2 },
  { name: 'Redesign: messages and background jobs', note: 'Screens 28 to 37, dark and light', step: 1 },
  { name: 'Sign in, number and code', note: 'Dark and white, with and without the keyboard', step: 4 },
  { name: 'Opening animation', note: 'The mark and name rise with an eased motion', step: 4 },
  { name: 'Loading screen', note: 'One circle at a time, on every start', step: 3 },
  { name: 'Profile with account details and Change PIN', note: 'Being refined in the app', step: 3 },
  { name: 'The mark breathing while the landing page waits', note: 'Prototype ready, awaiting approval', step: 1 },
  { name: '4-digit PIN screens', note: 'Four boxes; the server is ready', step: 1 },
  { name: 'Personal information screen', note: 'What AltSelf may use as memory', step: 1 },
];

export const figmaSteps = ['Drawn in Figma', 'Approved', 'Built in the app', 'Measured on a phone'];
export const figmaStepsShort = ['Drawn', 'Approved', 'Built', 'Measured'];

export const next = [
  ['Finish the current round of testing', 'Including the remaining mail tests and voice.'],
  ['Carry testing through the rest of the app', 'Learning, standing permissions, chats between people, pictures.'],
  ['iPhone build', 'With its lock-screen and widget features.'],
  ['Hosted deployment', 'So testers outside the team can use the app.'],
  ['Web and launch', 'The fifth stage.'],
];

export const fromYou = [
  ['Terms and Privacy Policy text', 'The sign-in page already carries the line; the two pages behind it are waiting for their words.'],
  ['Company accounts for the hosted deployment', 'The cloud key service, the database project, hosting, and keys for the model and voice services.'],
  ['The name on the opening screens', 'The new sign-in carries the short name “Alt”. The rest of the app follows once the name is confirmed.'],
];

// Architecture page: how one request moves through the system.
export const requestFlow = [
  ['The phone calls the Brain API', 'Every call carries the person’s sign-in token.'],
  ['The API checks who is asking', 'It opens a piece of work scoped to that one person, does it, and saves it.'],
  ['A signal goes out, with no content', 'It names what changed and nothing else.'],
  ['The phone fetches the change', 'So content only ever travels through the API.'],
];

// Backend page: the loop the brain runs, in order.
export const brainLoop = [
  ['Ingest', 'A connector says something changed. A job reads it, removes duplicates and stores what is useful as encrypted evidence.'],
  ['Learn', 'A model proposes what to believe about the person. Code decides which proposals are kept. Someone else’s email can never create a belief or a permission.'],
  ['Track', 'Instructions, routines and reminders become open loops, each with a trigger. A heartbeat checks them every few minutes.'],
  ['Decide', 'For anything that matters the brain first writes what success looks like. A model proposes options, which always include waiting, asking and doing nothing.'],
  ['Bind', 'Code, not the model, fills in every exact account, thread, event and recipient. An unknown one stops the step.'],
  ['Gate and approve', 'The policy gate allows, drafts only, denies or asks for approval. Every outside action needs a one-time approval of its exact content.'],
  ['Run once', 'The worker runs the action exactly once. If the result is unclear, it checks the provider before any retry.'],
  ['Verify', 'A verifier reads the real account. Nothing is shown as done before that. A failed step can be replanned or undone.'],
  ['Learn from the result', 'A settled outcome can become a learned way of working, or a narrow permission the person confirms.'],
];

export const rules = [
  ['Models suggest; plain code decides', 'A model never sends, deletes or approves anything by itself.'],
  ['Nothing leaves without approval', 'A one-time approval of the exact content, unless the person has granted a narrow standing permission.'],
  ['Nothing is done until it is verified', 'Every result is checked against the real account before it is shown.'],
];

export const agentStack = [
  ['An agent that uses tools', 'The chat can read mail and files and act on a request in one step, under the same approval rule.'],
  ['Long-term memory', 'AltSelf recalls what matters across conversations, and the person can see and manage it.'],
  ['AltSelf writes first', 'It can open a conversation when something needs attention, within daily limits and quiet hours.'],
  ['Spaces', 'Separate places for separate parts of life, such as work or study.'],
  ['Long jobs, documents and mini-apps', 'Work that takes longer than one reply, finished documents, and small apps inside a chat.'],
  ['Routines, goals and loose ends', 'Recurring work, weekly check-ins on a goal, and reminders of what was left unfinished.'],
];

// Progress page.
export const proven = [
  ['Mail', 'A reply written in the chat, approved on the phone, sent, and confirmed by reading Gmail back.'],
  ['Calendar', 'Events created and moved after approval, each one verified in the calendar.'],
  ['Notion', 'An edit made after approval and checked on the page.'],
  ['Undo and Deny', 'An approved action undone, and a draft denied from the review screen.'],
  ['Offline', 'A message typed in airplane mode was held, then sent exactly once when the network came back.'],
  ['Sign-in', 'The new opening was recorded on the phone and measured frame by frame against the design.'],
];

export const testSets = [
  ['Acting after approval, and checking the result', '271'],
  ['Learning and earning trust', '331'],
  ['Chats between people, pictures and invites', '346'],
];

export const pages = [
  { to: '/daily', name: 'Daily', line: 'What changed each day: merged, in progress and still open.' },
  { to: '/progress', name: 'Progress', line: 'Five stages, what the app does today, and what testing has proven.' },
  { to: '/architecture', name: 'Architecture', line: 'The parts of the system and how a request moves through them.' },
  { to: '/backend', name: 'Backend', line: 'How the brain decides, asks for approval, acts once and checks.' },
  { to: '/design', name: 'Design', line: 'New screens and how far each Figma update has moved.' },
];
