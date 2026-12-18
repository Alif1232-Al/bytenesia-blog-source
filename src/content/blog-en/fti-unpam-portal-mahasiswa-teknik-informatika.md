---
title: "ftiunpam.com: The Portal UNPAM Informatics Engineering Students Rely On"
description: "A student-built campus information portal covering class leader directories, academic calendars, and thesis submissions, plus an honest look at its technical side."
date: 2026-09-23
category: "Kuliah"
tags: ["unpam", "teknik-informatika", "portal", "sso", "skripsi", "mahasiswa"]
image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop"
author: "Alif Afriza"
originalSlug: "fti-unpam-portal-mahasiswa-teknik-informatika"
translatedAt: "2026-09-27"
sourceHash: "97d687a48c54fdd6"
---

## Let's Be Honest About This Portal First

**ftiunpam.com is not an official University of Pamulang site.** The portal was built in 2018 by Octaviana Anugrah, and according to notes left behind on its old pages, it initially ran on the personal subdomain `ftiunpam.octavianaanugrah.com` before officially moving to `ftiunpam.com` in early 2022.

I'm writing this first so there is no confusion about where it stands. Even though it is not an official campus product, this portal has become one of the most frequently used information gateways for UNPAM Informatics Engineering students. In fact, for some academic workflows such as thesis title submission, as far as we know this is standard practice on campus: you submit through the feature on this portal first, then continue to the academic system.

This article is not a promotion. I'm only observing what can be seen from the outside, examining the technical side behind it, and adding honest notes on the parts that fall short.

## What You Can Do on FTI UNPAM

### Class Leader Directory

The first main feature I noticed was the class leader directory. You can look up who your class leader is per study program, complete with identity details and a button to get in touch. For new students, this feature eliminates the long journey of asking for contact details through class group chats.

### Academic Calendar

This section is packed. The semester calendars shown span 2019/2020 all the way to 2026/2027, with weekly activity details: online learning schedules per session, course groups for the Regular C class, the start of lectures for each class, right through to the upload period for lecturers' community service proposals. What's interesting is that all this data is taken from official campus documents and presented again in a single, easily sortable table.

### MENTARI Online Learning Information

The elearning page contains information about MENTARI, which stands for Integrated Online Learning Management. There you'll find the online periods for Regular classes A, B, and C, a countdown to the closing date, plus links to circulars and rector decrees: the student code of ethics, learning management system usage, right through to online learning SOPs.

### Thesis Title and Proposal Submission

This is what makes the portal interesting. There is a title submission menu that connects to the thesis workflow, and from a technical standpoint it is clearly visible:

1. The submission menu is locked behind a login session. If you are not signed in, your request is immediately bounced back to the front page without ever touching the form.
2. The session uses a `PHPSESSID` cookie, meaning authorization is checked server side, not just decoration on the page.

For students heading into their final semester, this is a practical workflow: one portal for submitting a title, rather than relying on manual messages to a lecturer.

### Other Extras

There is also a giveaway page with winner announcements, an official Telegram bot `ftiunpambot`, and a homepage that describes its own scale: an online contact lookup medium for the academic community.

## One-Account Login, Wired Into the Campus Ecosystem

The second interesting part is how you sign in. This portal's login uses **SATU UNPAM**, the university's Integrated SSO System running at `satu.unpam.ac.id`. The concept is simple: one account, such as the `my.unpam.ac.id` email for students, is used to sign in to many UNPAM digital services at once.

Technically, the campus even provides a login button component that can simply be embedded on other sites. That means a third-party portal like this one doesn't need to build its own login system; it just directs users to the same SSO flow as the official academic services. No duplicate accounts, no passwords scattered across many places.

## The Technical Side Under the Hood

What I could check directly from the outside includes:

- **Server**: LiteSpeed with HTTP/3 support.
- **Backend**: PHP 7.4.33 with server-side sessions, cookie-based security.
- **Hosting**: shared hosting (Rumahweb), not a dedicated campus server.
- **Security features**: Monarx Protect and ionCube Loader installed.

Practical and sufficient for a load like this. Building a community portal doesn't require expensive hardware; what matters is upkeep.

## Honest Notes Before You Get Too Carried Away

As a blog that doesn't like to brown-nose, there are a few things worth considering:

**First, the `phpinfo` page is exposed.** The `/info` page displays the full PHP configuration, down to version and module details. This is an information leak that should not be exposed in production. Whether intentional or an oversight, this part should be closed off.

**Second, the PHP version in use is aging.** PHP 7.4 no longer receives official vendor security support. For a portal this busy the immediate risk is small, but it is worth noting when you talk about operational continuity.

**Third, dependence on a single maintainer.** Because this is a one-person project maintained by a student, the survival of its features depends on its maintainer. If the maintainer stops one day, the submission data that flows through the portal may end up with no one to carry it forward.

## Conclusion

ftiunpam.com is a real example that a campus digital ecosystem does not always grow out of bureaucracy. One person's initiative can become a gateway used by hundreds of students: checking the calendar, finding a class leader, right through to submitting a thesis title, with the same SSO account used for official services.

If you are an UNPAM Informatics Engineering student and have never opened it, this deserves to be one of your first bookmarks. And if you are learning to build your own systems, this portal makes a good small case study: features that real people use are worth more than features that are tidy but empty.

Also read the article about the CCNA program at UNPAM if you are still mapping out a campus networking learning path.
