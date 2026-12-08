# CampusConnect

Group 4 built this four-page class project for Thompson Rivers University students in Kamloops. Students can compare sample events, explore activity ideas and find campus venues.

## Run locally

Extract the ZIP, open the CampusConnect folder and double-click `index.html`. Keep the four HTML pages, `styles.css`, `script.js`, `images` and `media` together. The pages, video, photos, form and map open offline. The links to TRU, TRUSU and social profiles need an internet connection.

## Features to demonstrate

1. On Home, play **A quick guide to CampusConnect**. The 18-second MP4 uses the existing BBQ and Clubs Day photos and the campus map. Its directions appear on screen and as links beside the player.
2. On Events, select the BBQ photo to jump to the timetable. The clock above it shows the viewer’s local date and time and updates once a second.
3. Select **Career Fair 2026** in the table. The link targets the event’s ID. A CSS keyframe animation briefly highlights its details. The Events and Clubs photos also become fully opaque on hover or keyboard focus through a CSS transition.
4. Open Clubs & Activities. On a wide screen, the two cards in each row float left and right. On a phone they stack. Events uses CSS Grid. Contact uses Flexbox for the form and its information panel. Widen the screen from 760 to 761 pixels to see each layout change.
5. On Contact, select the map image to open the full-size local PNG. The text link opens the same image.
6. Each footer shows the page’s modification timestamp. JavaScript reads `document.lastModified` and writes it into the page. The clock on Events reads `new Date()` from the visitor’s device.

## Demonstrate the form

1. Enter Darah123 as the name, demo@mytru.ca as the email, choose a subject
   and enter a message. Submit. Dismiss the error alert. Focus returns to the name field.
2. Change the name to Adeolu Darah and enter demo@gmail.com. Submit. The
   email rule now gives its own alert and a message below the buttons.
3. Change only the email to demo@mytru.ca and submit. A confirmation pops
   up. After you press OK, the same confirmation appears under the buttons.
4. Edit a field to clear the confirmation, or use Clear form to start again.

## Known limitations

The name must start with a letter. Accented letters and other writing systems
are accepted, along with spaces, apostrophes, periods and hyphens after that
first letter. Both @mytru.ca and @tru.ca pass, including capital letters in
the domain. The browser checks the format. The form does not verify mailbox
ownership, send email or save messages. The November event listings are
examples from the group synopsis. The footer uses the modification time reported by the browser for each page. Extracting the ZIP or deploying the files can change that time.

## Future improvements

Campus organizers could replace the example dates with verified listings each term. A future version could send enquiries to an organizer and let students filter events by interest.

## Photo, map and video credits

The project video uses the two TRUSU photographs and the TRU map credited below. The campus aerial photograph also appears behind the links beside the video.
images/tru-campus.jpg
    Aerial view of the Kamloops campus. Thompson Rivers University.
    https://www.flickr.com/photos/thompsonrivers/54324804222/
    CC BY-NC-SA 2.0: https://creativecommons.org/licenses/by-nc-sa/2.0/
    Flickr display-size image.

images/back-to-school-bbq.jpg
    Thompson Rivers University Students' Union (TRUSU), Back-to-School BBQ.
    https://trusu.ca/campus-life/
    https://trusu.ca/wp-content/uploads/2025/03/campuslife-backtoschool.jpg

images/clubs-day.jpg
    Thompson Rivers University Students' Union (TRUSU), Clubs Day.
    https://trusu.ca/campus-life/clubs-day/
    https://trusu.ca/wp-content/uploads/2025/03/campuslife-clubsday.jpg

images/campus-map.png
    Thompson Rivers University, Kamloops campus parking map, October 2026.
    https://www.tru.ca/transportation/parking.html
    https://www.tru.ca/__shared/assets/parking-tiers56134.png
    Interactive campus map: https://www.tru.ca/map.html

The Contact page loads a smaller preview made from this map. Selecting it opens the original 5100-pixel image.

Social profiles are linked from the footer of https://www.tru.ca/.
