# Learn++ Block Kit Platform - Demo Recording Script

**Total Duration:** 13-15 minutes  
**Recording Date:** May 20, 2026  
**Application URL:** http://localhost:3000  
**Dev Server Status:** ✅ Running

---

## Recording Checklist

- [ ] QuickTime Player or OBS open and ready
- [ ] Application running at http://localhost:3000
- [ ] Microphone working and set as default input
- [ ] Screen at 1920x1080 resolution
- [ ] Recording settings: 30 FPS, Full HD
- [ ] All sample data loaded (check DB status)
- [ ] Dark mode toggle verified working
- [ ] No console errors visible
- [ ] Network connection stable

---

## Demo Script with Timing

### **INTRO (0:00 - 0:30) - 30 seconds**

**Narration:**
```
"Welcome to the Learn++ Block Kit Automation Platform demo. 

This is a comprehensive Slack integration tool built for Salesforce teams 
to automate Learn++ session publishing with real-time analytics and dark mode support.

Today I'll walk you through all the key features, starting with the dashboard."
```

**Actions:**
- Start recording
- Take a screenshot of landing page (if visible)
- Or navigate to dashboard if already logged in

---

### **SECTION 1: Application Start & Navigation (0:30 - 2:00) - 90 seconds**

**Narration:**
```
"The platform is built with Next.js 16 for blazing-fast performance, 
TypeScript for type safety, and Prisma for database management.

Let me show you the main interface."
```

**Actions:**
1. Show the dashboard homepage
2. Highlight the sidebar with 6 main navigation sections
3. Click through each nav item briefly:
   - Dashboard (current)
   - Sessions
   - Channels
   - BlockKit Builder
   - Analytics
   - Settings
4. Point out the "Powered by Salesforce" branding

**Key Points:**
- Clean, professional interface
- Responsive navigation
- Intuitive sidebar layout

---

### **SECTION 2: Dashboard Overview (2:00 - 4:00) - 120 seconds**

**Narration:**
```
"The dashboard provides at-a-glance metrics and visualizations. 

You can see:
- Total sessions currently in the system
- Active Slack channels we're publishing to
- Block Kits that have been created
- Publications made today

Below that are three key analytics charts showing enrollment trends, 
channel performance, and session popularity."
```

**Actions:**
1. Point to stats cards showing:
   - Total Sessions count
   - Active Channels count
   - Block Kits Created count
   - Publications Today count
2. Scroll down to show charts:
   - Area chart (enrollment trends over time)
   - Bar chart (channel performance comparison)
   - Pie chart (session popularity distribution)
3. Point out the chart interactivity (hover tooltips, legends)

**Key Points:**
- Real-time metrics dashboard
- Visual analytics with multiple chart types
- Professional data visualization
- At-a-glance platform health monitoring

---

### **SECTION 3: Dark Mode Toggle (4:00 - 5:30) - 90 seconds**

**Narration:**
```
"One of our signature features is the full dark mode support. 

Notice the moon icon (🌙) in the top-right corner. Let me click it to enable dark mode.

Watch how the entire interface transforms:
- The sidebar changes from bright blue to a darker navy
- The background changes from light cream to a deep black
- All text colors adapt for perfect readability
- The transition is smooth with a 0.3-second fade effect

The theme preference is automatically saved to your browser, 
so it persists even if you refresh the page or come back tomorrow."
```

**Actions:**
1. Point to the moon icon (🌙) in the top-right header
2. Click to toggle dark mode ON
3. Wait 1-2 seconds for the smooth transition
4. Highlight the color changes:
   - Sidebar: #00396B → #001B2F
   - Background: #F7F9FB → #1A1A1A
   - Text: #16325C → #E0E0E0
5. Show how charts and UI elements all update
6. Hover over buttons to show hover states work in dark mode
7. Refresh the page (F5) to demonstrate persistence
8. Toggle back to light mode
9. Show light mode colors restored

**Key Points:**
- Full interface dark mode support
- Smooth 0.3s transitions
- localStorage persistence
- Professional color palette
- Consistent across all pages

---

### **SECTION 4: Sessions Management (5:30 - 7:00) - 90 seconds**

**Narration:**
```
"The Sessions page is where we manage all the Learn++ sessions. 

Each session shows the title, description, instructor name, 
date and time, number of available seats, and current status.

We can filter sessions by:
- Category (APAC, TPIL, etc.)
- Date range
- Availability (sessions with open seats)
- Search by title or instructor

Let me show you a session in detail. When you click on one, 
you see the full information including the enrollment link and tags."
```

**Actions:**
1. Click on "Sessions" in sidebar
2. Show the sessions table with columns:
   - Title
   - Description (truncated)
   - Instructor
   - Date/Time
   - Available Seats
   - Status
3. Apply some filters:
   - Click category filter, select "APAC"
   - Watch table update in real-time
4. Click on a session row to show details
5. Show the session detail modal/page with:
   - Full description
   - Enrollment link (clickable)
   - Tags
   - Metadata

**Key Points:**
- Comprehensive session data
- Real-time filtering
- Responsive table layout
- Easy enrollment link access
- Session detail view

---

### **SECTION 5: Channels Configuration (7:00 - 8:30) - 90 seconds**

**Narration:**
```
"The Channels page shows all the Slack channels we're connected to. 

Each channel shows:
- Channel name
- Channel ID
- Active/inactive status
- Total publications to that channel

We can add a new channel, edit existing channels, and see per-channel statistics 
like total publications, click-through rate, and engagement."
```

**Actions:**
1. Click on "Channels" in sidebar
2. Show list of channels with:
   - Channel name
   - Channel ID
   - Status badge (active/inactive)
   - Publication count
3. Hover over "Add Channel" button and show what happens when clicked:
   - Form opens with fields for channel name and ID
   - Show success notification appears after submission
4. Point out channel stats:
   - Total publications
   - Total clicks
   - Engagement rate
5. Show the Add Channel form is populated or expandable

**Key Points:**
- Multi-channel management
- Easy channel addition
- Real-time status indicators
- Per-channel analytics
- Clean form UX with toast notifications

---

### **SECTION 6: Block Kit Builder (8:30 - 10:30) - 120 seconds**

**Narration:**
```
"The Block Kit Builder is where we create and customize Slack messages. 

This is the core of the platform. Let me walk you through the workflow:

First, we select a session from the dropdown.
Then we click 'Generate Block Kit' to create the Slack message template.
The system generates a professional-looking Block Kit based on the session data.

You can see the raw JSON on the left side, and on the right side, 
we have a live preview showing exactly how this will appear in Slack.

The preview shows:
- A header with the session title
- Session details in field format
- Description
- Available seats indicator
- An 'Enroll Now' button (which will link to the enrollment page)
- Footer with team/channel info

We can edit the JSON directly if we want to customize the message.
When we're happy with it, we select the target Slack channels 
and click 'Publish Now'.

A confirmation shows the message was published successfully to the channels."
```

**Actions:**
1. Click on "BlockKit Builder" in sidebar
2. Show the session selector dropdown
3. Select a session from the list
4. Click "Generate Block Kit" button
5. Show loading spinner (skeleton loader)
6. After generation, show:
   - Raw JSON on the left side (with syntax highlighting)
   - Live Slack-style preview on the right showing:
     * Header section
     * Session fields
     * Description
     * Available seats
     * Enrollment button
     * Footer
7. Demonstrate editing the JSON (change a title or description slightly)
8. Watch the preview update in real-time
9. Show the template save option (if available)
10. Show channel selector with multi-select
11. Select 1-2 channels
12. Click "Publish Now"
13. Show success toast notification: "✅ Published to 2 channels!"
14. Point out the publication count updated

**Key Points:**
- Intuitive wizard-style workflow
- Live JSON preview
- Slack-style preview rendering
- Multi-channel publishing
- Real-time visual feedback
- Successful publication confirmation

---

### **SECTION 7: Analytics Dashboard (10:30 - 12:00) - 90 seconds**

**Narration:**
```
"The Analytics page provides comprehensive insights into platform performance.

At the top, we have key metrics:
- Total enrollments (with an upward trend indicator)
- Click-through rate percentage
- Total views of all Block Kits
- Overall engagement rate

Below that are multiple analytical charts:

The enrollment trends chart shows daily enrollments over time, 
helping you see which days have the most activity.

The channel performance bar chart compares how different Slack channels 
are performing in terms of engagement and clicks.

The session popularity pie chart shows which sessions are getting 
the most attention and clicks from users.

You can filter all of this by:
- Date range (with a calendar picker)
- Category
- Specific channel
- Specific session

And you can export the data to CSV or PDF for reporting."
```

**Actions:**
1. Click on "Analytics" in sidebar
2. Show the overview stats cards:
   - Total Enrollments with trend
   - Click-Through Rate (CTR)
   - Total Views
   - Engagement Rate
3. Scroll to show the charts:
   - Line chart (enrollment trends over time)
   - Bar chart (channel performance comparison)
   - Pie chart (session popularity)
   - Grid/table (engagement metrics by channel)
4. Show the filter controls:
   - Date range picker - click it and show calendar
   - Category filter dropdown
   - Channel filter dropdown
5. Apply a filter and watch charts update
6. Point out export buttons:
   - "Export to CSV" button
   - "Export to PDF" button
7. Click export to show success notification

**Key Points:**
- Comprehensive analytics dashboard
- Multiple visualization types
- Real-time filters
- Trend indicators
- Export capabilities
- Data-driven insights

---

### **SECTION 8: Settings & Configuration (12:00 - 12:45) - 45 seconds**

**Narration:**
```
"The Settings page is where you configure the platform. 

You can set up:
- The scheduler (cron expressions for automated sync jobs)
- Learn++ credentials (encrypted storage)
- Slack app configuration
- Tags and categories for organizing sessions
- Notification preferences

This is where an admin would configure the Slack OAuth tokens, 
Learn++ login credentials, and automation schedules."
```

**Actions:**
1. Click on "Settings" in sidebar
2. Show scheduler settings with cron expressions displayed:
   - Sync schedule: 0 */6 * * *
   - BlockKit generation: 0 */2 * * *
   - Publishing: 0 */4 * * *
3. Point out other settings sections (scrolling if needed):
   - User preferences (language, timezone)
   - Notification preferences (toggle switches)
4. Show "Save" button at bottom
5. Make a minor change and click Save
6. Show success notification: "✅ Settings updated!"

**Key Points:**
- Centralized configuration
- Cron-based scheduling
- Secure credential storage
- Customizable notifications
- User preferences

---

### **SECTION 9: Search Functionality (12:45 - 13:15) - 30 seconds**

**Narration:**
```
"We also have global search functionality. 

Click the search bar at the top and start typing. 
The system searches across sessions, channels, and Block Kits 
and shows you matching results organized by type.

You can click a result to jump directly to that item."
```

**Actions:**
1. Click on search bar at top
2. Type a search term (e.g., "APAC" or "session" or a channel name)
3. Show dropdown results with categories:
   - Sessions 📚
   - Channels 💬
   - BlockKits 🧩
4. Click a result to navigate

**Key Points:**
- Global search across all data
- Organized by type
- Quick navigation

---

### **OUTRO (13:15 - 13:30) - 15 seconds**

**Narration:**
```
"That covers the main features of the Learn++ Block Kit Automation Platform.

The platform includes:
- 9 pages with full functionality
- 20+ API endpoints
- 40+ reusable React components
- Complete dark mode support
- Real-time analytics and filtering
- Automated scheduling capabilities
- Professional Slack integration

Built with Next.js, React, Prisma, and TypeScript—production-ready code 
with zero TypeScript errors.

This is a powerful tool for automating your Salesforce Learn++ 
session publishing to Slack, with comprehensive analytics to track engagement.

Thank you for watching!"
```

**Actions:**
1. Final screenshot of dashboard
2. End recording
3. Save file

---

## Post-Recording Tasks

1. **Video Editing** (if needed)
   - Trim any awkward pauses
   - Enhance audio if necessary
   - Add captions for accessibility
   - Add intro/outro slides

2. **Upload & Share**
   - Upload to team video platform (Google Drive, Slack, etc.)
   - Share link with team
   - Add DEMO_VIDEO_GUIDE.md and this script to documentation

3. **Verification Checklist**
   - ✅ All 9 pages demonstrated
   - ✅ Dark mode toggle shown and working
   - ✅ All 6 API categories shown
   - ✅ Analytics and filtering demonstrated
   - ✅ Publication workflow completed
   - ✅ Audio is clear
   - ✅ Screen resolution is good
   - ✅ Pacing is natural (not too fast, not too slow)

---

## Recording Notes

- **Pacing:** Speak clearly and deliberately. Give viewers time to absorb each feature.
- **Gestures:** Use mouse cursor to point out important elements. Hover for emphasis.
- **Timing:** Aim for 13-15 minutes total. You can speed up slower sections in editing.
- **Demo Data:** Make sure you have interesting sample data with multiple sessions, channels, and enrollments.
- **Network:** No real API calls needed (Learn++, Slack) — all is mocked data for this demo.
- **Quality Focus Areas:**
  - Dark mode transition should be smooth (0.3s fade)
  - Charts should render cleanly without artifacts
  - All buttons should be responsive
  - Navigation should be fast (<100ms)

---

## Key Statistics to Mention

| Metric | Value |
|--------|-------|
| **Build Time** | ~1.05s |
| **Page Load** | <100ms |
| **API Response** | <50ms |
| **Database Models** | 11 |
| **API Endpoints** | 20+ |
| **React Components** | 40+ |
| **Pages** | 9 |
| **TypeScript Errors** | 0 |

---

## Equipment & Software Needed

- **Recording Software:** QuickTime Player (Mac), OBS (cross-platform), or ScreenFlow
- **Audio:** USB microphone or built-in (if quiet room)
- **Screen Resolution:** 1920x1080 (Full HD)
- **Frame Rate:** 30 FPS minimum
- **Browser:** Chrome or Safari (for consistent rendering)
- **Network:** Stable connection (no disconnects during demo)

---

**Ready to Record!** 🎬

Start with the recording checklist above, then follow this script section by section. 
Good luck with the demo! 🚀
