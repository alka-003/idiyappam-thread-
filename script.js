let totalThreads = 0;
let pressCount = 0;

function pressMachine() {
  const threadsThisPress = Math.floor(Math.random() * 101) + 200; // 200–300
  totalThreads += threadsThisPress;
  pressCount++;

  const display = document.getElementById("threads");
  display.innerHTML = Total Threads: ${totalThreads}<br>Presses: ${pressCount};
}