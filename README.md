# Pin & Tray
A spatial parts tray for model makers. Pin the spots where three parts rest, then retrieve them in reverse. No timer, object recognition, or account is needed to use the Lens.

**[Watch the 33-second native demo](submission/Pin-and-Tray-demo.mp4)** · **[Open the Lens Studio project](Pin%20and%20Tray.esproj)** · **[Read the pre-build design brief](devpost/design-brief.md)**

[Public YouTube film](https://www.youtube.com/watch?v=yjtgSvTMDFc) · [Submitted Devpost project](https://devpost.com/software/pin-tray)

### Try the workbench
1. Download the repository ZIP, extract it, then open **Pin and Tray.esproj** in Lens Studio 5.25.1. If prompted about Bitmoji 3D.lsc, choose **Update and Open**. Select **SPECS** Preview. Expand the Preview panel for easier reading.
2. At **Mark part 1**, click the mat beside the wing. Click by the key, then by the gear. You can choose other spots. Keep marks at least **8 cm** apart. A rejected mark does not use a number or create an Undo step.
3. Click flag **3**. Click **Undo**; flag 3 returns to its saved spot. Click **3 → 2 → 1**. A small assembled bird confirms the tray is complete.
4. Click **New tray** to start another job. Undo is still available, including immediately after New tray. Resetting the Lens clears the session.

On glasses the intended interaction is point-and-pinch over a tracked horizontal surface. The three practice props and fallback mat are for the editor. **Tested in native Lens Studio Preview, not on physical SPECS.** We have not measured real surface accuracy, hand tracking, long-term comfort, or usability with model makers. Marks are session-local, not persistent or shared across devices.

### Reproduce the checks
- With Node supporting type stripping, run `node --experimental-strip-types --test tests/tray.test.mjs`.
- In Lens Studio's LEAF panel, run `pin-tray-opening-and-memory` against Preview after resetting it.
- Compare the [native sequence](evidence/native-sequence.jpg), [camera and world coordinates](evidence/native-camera.json), and [film timestamps](evidence/film-timecodes.json). [Iteration notes](evidence/iterations.md) describe what each check proves.
- [Tool and asset provenance](notices/README.md). The poster and assembled-bird source illustration are AI-generated. The demo after its title card is native Lens Studio footage with simulated inputs; the editor background is not footage of real glasses.