Driving Lesson – GreenPass is a static website designed to streamline the process of managing driving lessons, learners, and instructors efficiently. 
The system provides a digital platform for driving schools, students, and instructors to connect, schedule lessons, track progress, and maintain learner records.
GreenPass simplifies how driving schools operate by replacing manual paperwork with an interactive online system using Whatsapp. 
Students can register, book driving sessions, and while instructors can manage lesson schedules, update feedback, and monitor learner performance.

This project focuses on modern web technologies to deliver a responsive, user-friendly, and secure experience.


User Roles – Separate forum for Students, Instructors, and Admins.
Lesson Booking System – Students can book driving sessions with instructors directly and rest instructor will caterorize it.
Instructor Management – Instructors can manage schedules, student feedback, and progress reports.
Notifications & Alerts – Automatic notifications for bookings, and reminders.
Responsive UI – Built with React.js, Material UI, and Next.js for a seamless multi-device experience.

Frontend: HTML5, CSS, Javascript
Language: JavaScript
Version Control: Git & GitHub

Check out live Website:  https://drivinglessonsgreen.co.uk/

## Share the Website with npx

You can temporarily share the website with someone over the internet using
`npx`. This is useful for showing a local version without deploying it.

### Prerequisites

- Install [Node.js](https://nodejs.org/), which includes `npm` and `npx`.
- Open a terminal in the project folder.

### 1. Start the local website

From the project folder, run:

```bash
npx serve . -l 3000
```

If `serve` is not already installed, `npx` may ask for permission to install
it temporarily. Confirm the prompt, then leave this terminal running.

The website will be available locally at:

```text
http://localhost:3000
```

### 2. Create a public link

Open a second terminal and run:

```bash
npx localtunnel --port 3000
```

The command will display a public URL similar to:

```text
https://your-site-name.loca.lt
```

Send this URL to the person you want to share the website with. They can open
it from any device with an internet connection.

### 3. Stop sharing

Keep both terminals open while the website is being shared. To stop the
website and disable the public link, press `Ctrl+C` in both terminals.

The public link is temporary and may change the next time you start
LocalTunnel.
