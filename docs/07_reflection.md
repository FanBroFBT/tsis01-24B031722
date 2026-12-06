# Reflection (400-600 words)

## From first prompt to launch
I started this project by uploading the official submission guide and lesson slides to Claude and asking
it to explain the assignment in plain terms, since the instructions were long and spread across two
documents. Once I understood the scope, I gave Claude my real background - student ID, group, school
history (NIS grades 7-9, then School-Gymnasium No. 172), the five KBTU subjects I've completed, my
hobbies, my one existing project (fit-slot-gym) and my goal of becoming a Game Development specialist -
and we built the project step by step in the order the guide asks for: requirements first, then content
and privacy review, then design and UML, and only then the actual website code.

The biggest change from the first draft to the final site was tone. My first instinct, and an early
suggestion from the AI, leaned toward a "gamer" visual style to match my Game Development interest, but I
pushed back because this is a graded academic submission reviewed by a strict teacher, not a portfolio for
a game studio. We rebuilt the design around a plain navy/graphite palette, simple typography and no
unnecessary animation. I also did not have a usable profile photo, so instead of leaving a broken image or
inventing a stock photo, we used a simple initials avatar ("RB"), which felt more honest than faking a
personal photo.

Two real mistakes were caught only after I actually looked at the deployed site: the Kazakh version of my
name used an informal spelling instead of my official document name, and the education section claimed my
School-Gymnasium No. 172 certificate was an honors "Blue Diploma", which is simply not true - it's a
standard certificate. Both were fixed directly in the i18n files and in the content/privacy documentation,
and I made sure the fix was a separate, clearly labeled commit rather than being hidden inside an earlier
one.

## What I verified
Once the site was deployed to InfinityFree, I ran all 17 planned tests myself: switching between Kazakh,
Russian and English on the live URL, checking every section's content, clicking through to the
fit-slot-gym GitHub repository, resizing the browser to a 375px mobile width, tabbing through the page with
the keyboard only, disabling JavaScript to check the fallback behavior, and opening the site in a second
browser. I also asked a classmate to open the live site on their own device and tell me honestly if
anything was confusing or broken. One DevTools warning turned out to be caused by a browser extension
(uBlock Origin Lite) rather than a real site problem, which I only figured out by actually investigating
it instead of assuming the worst or the best.

## Remaining limitations
Language switching depends on JavaScript; with JavaScript disabled, the page still shows readable English
text but the language buttons stop working. The site runs on InfinityFree's free tier, so it may
occasionally be slow. I have no personal photo on the site by choice, since I didn't have one I was ready
to publish in time.

## Next improvement
The next thing I'd add is a real, approved profile photo and a short English/Russian/Kazakh video or GIF
walkthrough of the fit-slot-gym project, since right now it's only described in text with a link.
