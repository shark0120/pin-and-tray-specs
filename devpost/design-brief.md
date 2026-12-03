---
status: draft
---
# Design brief: Pin & Tray

## The one spatial moment
A model maker removes a wing, a winding key and a gear from a tabletop toy. They mark each resting spot. On reassembly, the Lens points back to the last part first. The commissioning user delegated topic and design selection for this entry. No interview or creator sign-off has taken place.

## Why it belongs on glasses
The order belongs beside the loose parts. Looking at the bench reveals the next pickup without putting down the model to check a photograph or a numbered list.

## Product or overlay
A manually marked overlay. The maker identifies each part; the Lens remembers a position and sequence during one session. Preview uses a virtual marking surface at tabletop scale. A handoff means that a second person can follow the existing marks in the same running session.

## Where things live
A stationary work mat (default 52 by 30 cm) is placed in front of the initial viewing position. Aim inside it to choose an individual location. Numbered flags rise above the marked spots. Keep instructions outside the work area.

## Hands and input
Point and release a pinch on the mat where the part rests. A distinct, numbered marker identifies each accepted placement. Pinch the requested numbered flag when retrieving a part. Undo restores the immediately preceding action and location. Targets use the standard InteractionKit trigger. Desktop clicks simulate pinches.

## When things show
While dismantling, show which part to mark next. After three accepted marks, emphasize the next pickup and retain the other locations. Confirm the last pickup with a completion state. Undo stays available. No clock, beat, camera classification or cross-device synchronization.

## Done criteria
1. Mark three different freely chosen locations and identify their order.
2. Move the viewpoint and see the marks stay in place.
3. An early pickup leaves the requested part active.
4. Collect part 3, undo, then see it return to exactly its former location.
5. Collect 3, 2 and 1 in order and return to the completed state.
6. Undo an accidental placement without discarding earlier marks.

## Out of scope
Persistent room maps, automatic identification, user accounts and multi-device sharing.

## Risks and open questions
Occlusion, target size and registration on a physical bench need glasses tests. The demonstration will distinguish desktop simulation from physical use. Default dimensions and colors are implementation choices.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources

