## The Problem & Solution

**The Problem:** Can text travel as music? The goal was to invent a new way to communicate using the frequencies of musical notes: turn a message into a melody, then have a computer listen to that melody and read the message back.

**The Solution:** Each letter from A to Z gets its own note. The frequencies form a geometric sequence, the same one that spaces the notes of a piano:

<p><strong>f<sub>n</sub> = f<sub>1</sub> × 2<sup>(n − 1) / 12</sup></strong></p>

Starting from C4 (261.63 Hz), every letter sits one semitone above the one before, so A is C4 and Z is C♯6 (1108.73 Hz). One program plays a message as a sequence of tones; a second listens through the microphone and uses the Fourier transform to find which note is sounding, then turns it back into a letter. Both are written in Python.

---

## Key Features

**Text to Tone**

- Type a message in A–Z and it plays as a melody, one note per letter.
- Each note is a pure sine wave lasting 0.5 s, with a 0.5 s pause before the next.
- A space becomes a longer, 1 s silence, so words stay apart.

**Tone to Text**

- Listens through the microphone in 0.5 s chunks and decodes automatically.
- A Fast Fourier Transform (FFT) finds the strongest frequency in each chunk, which is matched to the closest letter within ±5 Hz.
- Measures loudness (RMS) to tell silence from a note; more than 1 s of silence adds a space.
- Ignores the same note heard twice in a row, so one long note isn't read as two letters.
- Listening runs in a background thread, so the window stays responsive. Start, stop and reset with one click.

---

## Preview

<table>
  <tr>
    <td>
      <b>Text to Tone</b><br/>
      <img src="images/melody-cipher/texttotone.png" alt="Text to Tone window with BUTTERFLY typed in, ready to play as notes" />
    </td>
    <td>
      <b>Tone to Text</b><br/>
      <img src="images/melody-cipher/tonetotext.png" alt="Tone to Text window with buttons to decode, stop and reset, showing the decoded word BUTTERFLY" />
    </td>
  </tr>
</table>
