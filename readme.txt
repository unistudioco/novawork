=== NovaWork ===
Contributors: unistudio
Donate link: https://ko-fi.com/unistudioco
Tags: project management, kanban, time tracking, team collaboration, productivity
Requires at least: 6.4
Tested up to: 7.1
Requires PHP: 8.1
Stable tag: 1.4.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Project management, a kanban board and time tracking inside WordPress: a calm workspace for team collaboration and productivity.

== Description ==

NovaWork brings project management, a kanban board and time tracking into the WordPress site you already own. It is made for teams of 2 to 10 people who want one calm place to plan, decide and get work done.

* **No seat prices, no subscription.** Add the whole team at no cost per person. Every feature in NovaWork is free.
* **Your data stays on your site.** Tasks, decisions, chat, files and tracked time are stored in your own WordPress database and uploads folder, not on someone else's servers. The only outside requests are two optional ones, listed under External services.
* **Members never need wp-admin.** The team works at the workspace's own address, with its own sign-in page. Only administrators use NovaWork's settings.

If your small team pays per seat for a project tool it only half uses, NovaWork is a quieter alternative: projects, a board, a roadmap, decisions, a focus timer, team chat and notifications, in one app.

It is not another everything-tool. Few buttons, no setup project, nothing to configure before the team can start: open the workspace, add a task, press play.

= Focus Mode & Time Tracking =

* **Your three.** Each person keeps a short list in Now (three by default). Everything else waits in Next or Later.
* **One timer, one click.** Press play on a task and the time is tracked on the server, so a reload or a second device never loses or double-counts it.
* **Time away is never counted.** After a while without activity the timer asks "Still working?". Fold your laptop, close the tab or lose your connection, and the timer stops where your device went quiet.
* **Team today** shows who is here, what they are working on and how long they tracked today.
* **Due soon and waiting on a decision**, on one page.

= Kanban Board, Projects & Roadmap =

* A board with **Now, Next, Later and Done**. Drag to reorder or move between columns.
* **Subtasks** as a checklist inside a task: tick, rename, give a step to a teammate and drag to reorder. Cards show progress such as 2/5.
* Priorities, due dates, assignees, notes and comments on every task.
* **Projects** with a goal, a colour, start and target dates and a hard deadline.
* A **roadmap** by months or quarters, with today always one click away.

= Team Decisions & Voting =

* Write down the questions that block work, with context and a date to decide by.
* **One person decides; votes advise.** Ask the team to vote on up to 8 options, then the person named records the decision. The options with the most votes rise to the top (or keep the order you wrote them in).
* Every decision keeps its answer, who decided and when.

= Team Chat, Comments & Notifications =

* **Team chat** that docks to either side, floats anywhere or opens as a sheet on phones. Shift+Enter starts a new line.
* **@mentions** and **/links** to tasks, decisions and projects, in chat and in comments. Reply, edit and delete, with Undo.
* **Files** in chat, kept private: never in the Media Library, served only to signed-in members.
* **Notifications** for what is about you (assigned, mentioned, asked to vote, comments, due dates) and a **Workspace** feed of what the team did.
* **Desktop alerts** while the workspace is open in a background tab, turned on per device from the bell.
* **Quick search** across tasks, projects, decisions and the whole chat history.

= Self-Hosted & Made for Your Site =

* **Its own address** (yoursite.com/novawork/ by default, or the home page of a site or subdomain), its own sign-in page and no theme styles leaking in.
* **Your name, icon, logo and accent colour.** Light and dark mode follow the device.
* **Install it as an app** on phones, tablets and computers, with your icon and its own window. No app store.
* **Members are WordPress users.** Invite people with a link or by email, or tick "NovaWork member" on an existing user's profile. Nobody signs up on their own.
* **Every choice is a setting**: tasks in Now, the inactivity reminder, upload size and types, who records decisions, message editing, retention and more.
* **Privacy built in**: personal data export and erasure through WordPress's own tools, suggested privacy-policy text, and an uninstall that removes everything only when you ask it to.
* **A welcome tour** shows each new member around the first time, and anyone can take it again from their menu. Administrators reach the settings from the same menu.
* **Translation ready**, in the member's own language.

= What It Is Not =

NovaWork is deliberately small, and that is what keeps it calm for a team of 2 to 10. It has no Gantt charts, custom fields, automation builders or client portals, and won't add them. If your work depends on those, a larger project tool will serve you better. If your team wants a quiet place to agree on what matters and get it done, you're in the right place.

= Source Code =

NovaWork's JavaScript and CSS are built with Vite. The unminified source ships in the plugin (assets/src, with package.json and vite.config.js), and the full development repository is public: https://github.com/unistudioco/novawork

To build the assets yourself: `npm ci && npm run build`.

== Installation ==

1. In WordPress, go to Plugins → Add New, search for "NovaWork", then install and activate it. Or upload the zip under Plugins → Add New → Upload Plugin.
2. Go to **NovaWork** in the admin menu to open the workspace. Three sample items show you where to start; remove them in one click when you are ready.
3. Invite your team under **NovaWork → Settings → Members**.
4. Optional: choose the workspace's address, name, icon and accent colour in the same settings screen.

Members use the workspace at its own address (yoursite.com/novawork/ by default). They never need to see wp-admin.

== Frequently Asked Questions ==

= Who can use the workspace? =

Members only: administrators, users with the NovaWork Member role, and users whose profile has "NovaWork member" ticked. Everyone else, signed in or not, is kept out of the workspace and its data.

= How do I add my team? =

Go to NovaWork → Settings → Members and create an invite link (anyone with the link can join once) or an invite for an email address. A new person creates their account on the workspace's own page and becomes a member. To give someone who already has an account access, tick "NovaWork member" on their profile under Users.

= Does it need an outside service or an account somewhere? =

No. Everything is stored in your WordPress database and your uploads folder, and the app talks only to your own site. Two things can load from outside, and both follow your settings: the Satoshi and Supreme typefaces from Fontshare (off until an administrator turns them on) and members' Gravatar pictures (only when Settings → Discussion → "Show Avatars" is on). See "External services" below.

= How do changes reach the rest of the team? =

The app checks for changes every few seconds while it is open (a setting) and less often in a background tab. There are no websockets, so it works on ordinary shared hosting.

= What happens to the timer if I close my laptop? =

It stops where your device went quiet, so time nobody was there for is never counted. The same happens when the window is closed or the connection is lost for longer than the inactivity reminder (10 minutes by default). The next time you're back, NovaWork asks "Were you working?": Count it puts the time back, up to the moment you choose. Working on another device with NovaWork open keeps it running, and an administrator can fix any session by hand.

= Can everyone change every task? =

By default, members change their own work: tasks they created or are assigned to, and projects and decisions they created. Everyone can still comment, vote and track time on anything, and administrators can change everything. Settings → "Who can change work" switches to "Anyone in the team".

= Why don't I see the option for desktop alerts? =

Browsers only allow alerts on secure (https) sites, and an administrator can switch them off for everyone. On an iPhone or iPad, Safari offers alerts only to web apps added to the Home Screen (iOS 16.4 or later).

= Can members install it as an app? =

Yes. In Chrome, Edge and on Android, choose "Install app" in the team menu. On an iPhone or iPad, open the workspace in Safari and choose Share, then Add to Home Screen; in Safari on a Mac, File, then Add to Dock. The app uses the workspace icon from Branding and opens in its own window. It needs a secure (https) site. An administrator can switch it off in Settings.

= Can the workspace be the whole site, on its own subdomain? =

Yes. Install WordPress on the subdomain, then in NovaWork → Settings → Workspace set "Where it lives" to "The site's home page". You can also turn on "Show only the workspace" so visitors never see the theme.

= Where are files stored? Are they public? =

In a private folder under wp-content/uploads/novawork, with random names and no file extensions. They are never added to the Media Library and are served only through an address that checks the visitor is a signed-in member. On Apache the folder also refuses direct requests; on nginx the unguessable names protect it.

= Does it work with Multisite? =

Yes, per site: each site in a network has its own workspace. A shared workspace across a network is not part of NovaWork.

= Is my theme or another plugin going to break the workspace? =

The workspace prints its own page and does not load your theme's styles, so it looks the same on any theme.

= What happens to our data if we delete the plugin? =

Nothing is removed unless you turn on NovaWork → Settings → Data → "Delete everything when NovaWork is deleted". Deactivating never removes data.

= Is there a Pro version? =

Not yet. Everything in NovaWork is free, with nothing locked, and it stays free: no feature will move behind Pro. A Pro add-on with an AI teammate is planned. Administrators can join its waitlist from NovaWork → Settings; the button opens a page on our website and nothing is sent from your site.

== Screenshots ==

1. Focus: your three, the timer, who is here today and what is due.
2. The board, with subtasks, priorities and due dates on every card.
3. A task with its checklist, comments and tracked time.
4. The roadmap by months.
5. Decisions, with the team's vote.
6. The board with team chat docked beside it and your notifications open.
7. Time: where the hours went, by day, project and task, for a day, week, month or year.
8. The board in dark mode.
9. The members' own sign-in page, with your workspace's name.
10. Settings, in wp-admin.
11. On a phone, with the timer running: the same workspace, ready to install as an app.

== External services ==

NovaWork stores everything on your own site. It contacts outside services only for these two optional things, and only on the workspace's own pages:

= Fontshare (typefaces) =

The workspace uses the Satoshi and Supreme typefaces, which Fontshare (by Indian Type Foundry) provides only from its own servers. The setting "Load Satoshi and Supreme from Fontshare" is off until an administrator turns it on (NovaWork → Settings offers it once). When it is on, each time someone opens the workspace or its sign-in page their browser requests the stylesheet from api.fontshare.com and the font files from cdn.fontshare.com. Fontshare receives the visitor's IP address and browser details, as with any web request. No other data is sent. While it is off (the default), the workspace uses the device's own fonts and loads nothing from Fontshare. The setting is in NovaWork → Settings → Fonts and privacy.

Fontshare: https://www.fontshare.com/ – a free font service by Indian Type Foundry: https://www.indiantypefoundry.com/ – Neither publishes separate terms of use or a privacy policy; the terms for these typefaces are the ITF Free Font License: https://www.fontshare.com/licenses/itf-ffl

= Gravatar (profile pictures) =

When Settings → Discussion → "Show Avatars" is on, members' pictures come from Gravatar, a service by Automattic. The browser requests each picture from secure.gravatar.com using a hash of the member's email address (never the address itself). Members without a Gravatar see their initials instead. Turn off "Show Avatars" and nothing is requested.

Gravatar: https://gravatar.com/ – Automattic privacy policy: https://automattic.com/privacy/

== Privacy ==

NovaWork keeps the workspace's data in your WordPress database: tasks, projects, decisions, comments, chat messages and their files, tracked time, votes, notifications and the team feed, each linked to the member who wrote or did it. Members' browsers keep a few preferences in local storage (filters, the chat window's position, the notifications tab and whether desktop alerts are on). The installed app's small worker script stores nothing; it only shows an offline page.

NovaWork works with WordPress's personal data tools (Tools → Export Personal Data and Erase Personal Data), and adds suggested text for your privacy policy to WordPress's policy guide (Settings → Privacy → Policy Guide).

== Credits ==

NovaWork bundles two Arabic typefaces, both under the SIL Open Font License 1.1 (licence files in assets/fonts): IBM Plex Sans Arabic (IBM Corp.) and Noto Sans Arabic (The Noto Project Authors). They are the Arabic subsets Google Fonts publishes, served from your own site; browsers download them only when a page has Arabic text, and nothing is fetched from outside your site at run time.

== Changelog ==

= 1.4.0 =
* New for developers: an add-on can create and delete projects, tasks, checklist items and decisions through the write API (NovaWork\Api), with the same checks and rights as the app. An agent works on behalf of a member, with that member's rights; what it makes is marked as made by the agent.
* New for developers: Api::quietly() runs a batch of work without a notification or a team-feed row for each item, so an add-on can tell each person once.
* New for developers: window.novawork.app.sync() fetches what changed at once, so items an add-on just created show up without waiting for the next sync.
* New: right-to-left languages and Arabic. The workspace, sign-in page and settings mirror for Arabic, Hebrew and other right-to-left languages, and text people write keeps its own direction (English inside an Arabic workspace, and the other way round). Arabic text uses IBM Plex Sans Arabic and Noto Sans Arabic, bundled with the plugin.
* New for developers: an add-on built with NovaWork's Vite plugins gets right-to-left copies of its stylesheets, loaded by WordPress on right-to-left sites.

= 1.3.0 =
* New: "Away until…". Set a holiday or days off from the team menu, with an optional note: your avatar shows a small moon and Team today says "Away until Fri 5 Dec" until the day you pick, then it ends by itself. Administrators can set it for anyone.
* New for developers: extension points for add-ons. An add-on can post in chat, comment and notify as a member or as its own agent through one write API (NovaWork\Api), and hear about every new notification.
* New for developers: agents registered by an add-on can be @mentioned in chat and comments, and named in a decision's "Who decides". The agent gives its advice; the person who opened the decision records it.
* New for developers: an add-on can add a header button, a row in the team menu, its own notification kind, a button on messages and comments, a status line under a thread, its own panel (a dialog, or a window that docks like the team chat), a launcher button in the corner and a keyboard shortcut, show text with mentions and links as chat does, send data with the app's start and every sync, add its own settings checked like NovaWork's, and build its own page under the NovaWork menu with the settings screen's look and tools. An add-on built with Vite like NovaWork registers its scripts, styles and their translations in one call. All hooks are listed in the README on GitHub.
* Changed: the Pro waitlist note now says what to expect: two emails at most, a quick vote on what ships first and one when Pro is ready.

= 1.2.0 =
* New: "Were you working?" When NovaWork stops a timer on its own (a sleeping laptop, a closed window, no internet, no answer to "Still working?"), it asks you the next time you're back, and Count it puts the time back. Setting: Ask after an automatic stop.
* New: "Still working?" also shows as a desktop or phone alert when the workspace isn't the window in front, with "I'm still working" and "Pause" on it.
* New: the timer works offline: it keeps counting, Stop is remembered and saved when the connection returns.
* New: administrators fix time by hand on the Time page: add a session, change its task, start and end, or delete it with Undo.
* New: members change their own work: tasks they created or are assigned to, and projects and decisions they created. Anyone can still comment, vote and track time. Administrators can change everything. Setting: Who can change work.
* New: a "Pro waitlist" link on NovaWork's row in Plugins, for administrators, next to Deactivate. It opens the waitlist page; nothing is sent from your site.
* Improved: the Time page lists every session in the period, not only the newest eight.
* Fix: activity from a moment offline now reaches your other devices once you're back.
* Fix: in chat and comments, the Reply, Edit and Delete buttons no longer cover the end of a message's first line, so a /link there can always be clicked.
* Fix: the bell keeps its tooltip while it shows how many notifications are unread.
* Fix: the “Who does” menu on a subtask stays open while the task updates in the background.
* Fix: a long notification in the bell shows three lines at most; the full text stays in chat.

= 1.1.0 =
* New: install the workspace as an app on phones, tablets and computers, with the workspace icon and its own window, and a calm offline page. Setting: Installable app.
* New: vote options with the most votes rise to the top, and glide to their new place as votes change. Setting: Order of vote options (most votes first, or as written).
* New: one smooth tooltip for icon buttons and the timer, with the T shortcut, instead of the browser's plain popups.
* Fix: with the workspace open on two devices, "Still working?" no longer appears on one while you work on the other, and never pauses the timer then; it closes by itself when you're active elsewhere. "I'm still working" no longer reopens on Android.
* Fix: the Time page's Today chart now covers the whole day, 00:00 to 23:59; time tracked after midnight was counted but not drawn.
* Fix: the personal data export showed the wrong "Last seen" date.
* New: a "Pro waitlist" button on the settings screen, for administrators only. It opens a short note about the planned Pro add-on with a link to its waitlist; nothing is sent from your site.

= 1.0.0 =
* First release: Focus with a server-side timer, the board with subtasks, projects and the roadmap, decisions with team votes, time analytics, team chat with mentions, links and private files, notifications with desktop alerts, quick search, invites, branding, privacy tools and translations.

== Upgrade Notice ==

= 1.4.0 =
For developers: add-ons can create and delete work through the write API, on behalf of a member.

= 1.3.0 =
"Away until…" for holidays and days off, and extension points for add-ons: a write API, agents in mentions and decisions, and places in the app and the settings screen.

= 1.2.0 =
A smarter timer that never loses time silently, admin time editing, and members changing only their own work (a setting).

= 1.1.0 =
Install the workspace as an app, vote options ordered by votes, new tooltips, and a timer fix for teams who use NovaWork on two devices.

= 1.0.0 =
First release.
