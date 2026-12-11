## The Problem & Solution

**The Problem:** Adding one event in iPhone Calendar takes a dozen taps: open the app, tap +, type a title, open the date picker, scroll to the day, scroll the hour and minute wheels, pick a calendar, save. Repeating events and to-dos take even more. And when you want to know "what does December look like?" or "which days am I free next week?", the only way is to scroll through the calendar and work it out yourself.

**The Solution:** **Talkendar** is a web calendar you type into. One short English sentence such as `dentist tmr 2pm`, `gym every Mon Wed 7am` or `pay rent by Fri !high` becomes an event or task as you type, and Enter saves it. **Everything syncs both ways with iPhone Calendar through iCloud.** The same box answers questions about your calendar, like `summary of December` or `which days are free next week?`, and it can prepare changes, like `move my dentist to 4pm`, that are only saved when you tap Confirm. It runs on free tiers only, at $0 a month.

---

## Key Features

- **One-sentence quick add.** Dates, times, repeats (`every Mon Wed`), deadlines (`by Fri`) and priority (`!high`) are read as you type. A live preview shows how the sentence was understood. Dates are day first (`23/12`), times are 24-hour.
- **Two-way iPhone sync** through iCloud CalDAV. New events and edits reach iPhone Calendar as you save them, and iPhone changes come back when the app opens and every 2 minutes while it's open. Events keep their iPhone calendar colors.
- **Ask the calendar** Talkendar tells a question from a new event using simple rules (`summary of December` is a question, `do laundry sat` is an event), and you can switch it either way with one tap.
- **Answers built on real calendar data.** A Gemini model calls calendar tools (list, search, free days, free time slots, summary) that do the counting. It sees event titles and times only, never notes.

---

## Preview

Screenshots of the web app. The answers are from the real Gemini model.

<table>
  <tr>
    <td>
      <b>Quick add with live preview</b><br/>
      <img src="images/talkendar/01-quick-add.png" width="360" alt="Typing 'call with Ann tmr 9:15' shows a preview card: Fri 11 Dec, 09:15–10:15, a choice of three calendars, and Save" />
    </td>
    <td>
      <b>Ask instead of add</b><br/>
      <img src="images/talkendar/03-ask-card.png" width="360" alt="Typing 'summary of December' switches the preview to an Ask Talkendar card showing 19 questions left today, with Ask and 'Add as event instead'" />
    </td>
  </tr>
  <tr>
    <td>
      <b>Summary of a month</b><br/>
      <img src="images/talkendar/04-summary-answer.png" width="360" alt="Answer to 'summary of December': each event of the month with its date and time, and a chip for each event" />
    </td>
    <td>
      <b>Free days</b><br/>
      <img src="images/talkendar/05-free-days.png" width="360" alt="Answer to 'which days are free next week?': every day from Mon 14 Dec to Sun 20 Dec" />
    </td>
  </tr>
  <tr>
    <td>
      <b>Earlier answers stay below</b><br/>
      <img src="images/talkendar/06-earlier-answers.png" width="360" alt="Typing a new sentence keeps the last answer, 'which days are free next week?', below the preview, with 'Show 1 earlier' for older ones" />
    </td>
    <td>
      <b>Month view</b><br/>
      <img src="images/talkendar/09-month.png" width="360" alt="December 2026 month grid with today highlighted and each day's events shown by title" />
    </td>
  </tr>
</table>

---

## More in the README

- [How it works](https://github.com/Poonmeemana/talkendar#how-it-works): architecture diagram, the three paths (quick add, sync, ask), and a step-by-step diagram of an AI change waiting for Confirm.
- [Tests](https://github.com/Poonmeemana/talkendar#tests): 429 automated tests (261 pytest, 168 Vitest), how they run offline, and what each test file covers.
- [Run it locally](https://github.com/Poonmeemana/talkendar#run-it-locally): setup steps and environment variables.
