---
title: Live Scoring System setup manual
date: 2025-12-21
description: How to set up and run the Live Scoring System for a robotics competition, from hardware to event day.
---

The [Live Scoring System](https://github.com/lgthevinh/live-scoring-system) is a web-based application that gives real-time updates on scores and statistics during robotics competitions. It runs on a local network and works from desktops, tablets and smartphones. This manual covers how to set it up and run it for an event.

## Who uses it

- **Event organizers** manage and display scores during competitions, keeping the event running smoothly and the audience engaged.
- **Scorekeepers** enter scores and update match information in real time.
- **Teams and spectators** follow live scores and match statistics on the big screens at the event.

## Hardware requirements

**Displays**

- Large monitors or projectors to show scores to the audience, preferably 27 inches or larger with HDMI.
- At least one display per field, for on-field live scoring and the match timer.

**Tablets**

Android and iOS tablets both work. Recommended specs:

- Screen size: 9 inches or larger
- Operating system: Android 8.0+ or iOS 12.0+
- Wi-Fi for network access
- Google Chrome as the browser, for best compatibility

**Network**

- Use a dedicated local network for the scoring devices, so the connection stays secure and stable.
- Restrict access to authorized devices only, to keep outside devices off the system.
- Use wired Ethernet wherever possible. The referee tablets are the exception, since they need to move around the field.

## System requirements

The scoring server runs on Windows and macOS.

**Server computer**

- Windows 10, or macOS 10.15 (Catalina) or later
- Google Chrome, latest version recommended
- 4 GB RAM minimum, 8 GB recommended
- 500 MB of free disk space
- Ethernet adapter, recommended for a wired connection

**Tablets**

- Android 8.0+ or iOS 12.0+
- Google Chrome, latest version recommended
- Wi-Fi for network access

## Operation architecture

The system can be arranged in different ways depending on the size of the event. This is the most common configuration:

![Operation architecture: the scoring server, field displays and referee tablets on one local network](./live-scoring-system-setup/operation-architecture.jpg)

1. **Scoring server laptop** hosts the application and stores all scoring data. Connect it to the local network over Ethernet for stability.
2. **Field display monitors** connect to the scoring server and show real-time scores and match information to the audience.
3. **Referee tablets** are used by referees to enter scores and update match information. They connect to the scoring server over the local network, usually by Wi-Fi.
4. **Network switch or router** creates the dedicated local network, so the devices talk to each other securely and reliably.

## Download and run

Download the latest version from the [Live Scoring System releases](https://github.com/lgthevinh/live-scoring-system/releases). Pick the build for the event you are organizing (FANROC, FARC and so on), read its release notes, and use the latest stable version.

**Before you start**

- Install Google Chrome and make it the default browser. Firefox is not supported.
- Disable any firewall or antivirus protection on the server computer.
- Disable ad blockers on every device that uses the system. They sometimes mistake server resources for ads.
- Clear the browser cache.

**Start the server**

1. Extract the downloaded ZIP file anywhere on your computer.
2. Open the folder that holds the run files:

   ```text
   {extracted_folder}/
       vrc-scoring-system/
           run.bat   (Windows)
           run.sh    (macOS)
   ```

3. Run the file for your operating system:
   - Windows: double-click `run.bat`
   - macOS: open a terminal in that folder and run `sh run.sh`
4. The server starts and prints a message saying it is running.

![The scoring server running in a terminal](./live-scoring-system-setup/run-system.jpg)

Open the system in a browser by entering the host machine's IP address, such as `http://{your_host_machine_ip}`, or the URL printed in the terminal.

## Log in

The system asks you to log in. From the host machine, use the default account:

- **Username:** `local`
- No password is needed for local access.

![The login screen](./live-scoring-system-setup/login-screen.jpg)

## Running an event

After logging in you land on the main page. Follow these steps to set up and run scoring for your event.

### Before the event

Open the **Event dashboard** to set up the event: its details, teams, matches and scoring rules.

![The event dashboard](./live-scoring-system-setup/event-dashboard-screen.jpg)

From the Event dashboard you can:

- Create and manage events, and choose which event is active.
- Open the **Event Tools** tab to create accounts for scorekeepers and referees, add or import teams, and generate the match schedule.

Click **Set Active** to make your event the active one.

### During the event

Go to the main screen to see the schedule, rankings, results and other options.

![The main screen with schedule, rankings and results](./live-scoring-system-setup/main-page.jpg)

### After the event

Match results and rankings are saved for record-keeping and analysis. Next to the run file you will find the event database, named `{EVENTCODE}.db`. The detailed score of every match is saved as a JSON file in the `files` folder.

## Troubleshooting

If something goes wrong, [open an issue](https://github.com/lgthevinh/live-scoring-system/issues) on the Live Scoring System repository.
