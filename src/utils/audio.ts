/**
 * Web Audio API synthesizer for the task countdown and louder wakeup alarms.
 * Zero external files needed, totally offline-ready and fully reliable in-browser.
 */

let audioCtx: AudioContext | null = null;
let alarmInterval: any = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Starts a rhythmic alarm sound simulating a physical alarm ringer.
 */
export function startWakeupAlarm() {
  stopWakeupAlarm();
  const ctx = getAudioContext();
  
  let beepCount = 0;
  alarmInterval = setInterval(() => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Alternating high and low pitch to sound alarming
      osc.type = 'sine';
      osc.frequency.setValueAtTime(beepCount % 2 === 0 ? 880 : 1200, ctx.currentTime);

      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.3);
      beepCount++;
    } catch (e) {
      console.warn('Audio play blocked or failed', e);
    }
  }, 500);

  // Vibrate browser device if supported
  if ('vibrate' in navigator) {
    navigator.vibrate([300, 200, 300, 200, 300]);
  }
}

/**
 * Stops any actively ringing wakeup alarm.
 */
export function stopWakeupAlarm() {
  if (alarmInterval) {
    clearInterval(alarmInterval);
    alarmInterval = null;
  }
}

/**
 * Plays a single sweet notification beep (for task completion / timer finished)
 */
export function playNotificationBeep() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5 note
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.1); // Sweeps to A5

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.5);

    if ('vibrate' in navigator) {
      navigator.vibrate(100);
    }
  } catch (e) {
    console.warn('Audio play blocked or failed', e);
  }
}
