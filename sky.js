// Fixed landscape illustration. No observation or outcome is used here.
export function landscape(c) {
  const g = c.getContext("2d");
  let seed = 68;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let sky = g.createLinearGradient(0, 0, 0, 320);
  ["#101932", "#243e76", "#906bc7", "#f2a88f"].forEach((v, i) =>
    sky.addColorStop(i / 3, v),
  );
  g.fillStyle = sky;
  g.fillRect(0, 0, 1600, 320);
  for (let i = 0; i < 580; i++) {
    g.fillStyle = "rgba(255,255,255," + rand() + ")";
    g.beginPath();
    g.arc(rand() * 1600, rand() * 210, rand() * 1.7, 0, 7);
    g.fill();
  }
  g.fillStyle = "#ffefdb";
  g.shadowColor = "#eedafa";
  g.shadowBlur = 40;
  g.beginPath();
  g.arc(1040, 106, 38, 0, 7);
  g.fill();
  g.shadowBlur = 0;
  function ridge(points, dark, light) {
    let y = points[0],
      x = 0;
    for (let j = 1; j < points.length; j++) {
      const end = points[j],
        slope = (end - points[j - 1]) / 100;
      for (let i = 0; i < 100; i += 2, x += 2) {
        y +=
          2 * slope +
          (rand() - 0.5) * 6 +
          (points[j - 1] + slope * i - y) * 0.12;
        g.fillStyle = dark;
        g.fillRect(x, y, 2, 340 - y);
        if (light) {
          g.fillStyle = light;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + 3, y + 1);
          g.lineTo(x - 25, y + Math.max(1, (225 - y) * (0.15 + rand() * 0.45)));
          g.fill();
        }
      }
    }
  }
  ridge(
    [
      250, 240, 200, 190, 170, 155, 205, 126, 180, 118, 199, 160, 91, 170, 130,
      165, 110,
    ],
    "#434883",
    "#9884c0",
  );
  ridge(
    [
      250, 240, 200, 190, 170, 155, 205, 180, 110, 200, 230, 190, 154, 208, 175,
      160, 142,
    ],
    "#242f5b",
    "#515b92",
  );
  ridge(
    [
      310, 310, 300, 280, 260, 220, 245, 222, 201, 246, 265, 233, 202, 183, 195,
      222, 208,
    ],
    "#101b38",
  );
  g.strokeStyle = g.fillStyle = "#0a1021";
  g.lineWidth = 4;
  const line = (x, y, a, b) => {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(a, b);
    g.stroke();
  };
  for (let i = 0; i < 23; i++) {
    line(1280 - i * 0.55, 58 + i * 8, 1280 + i * 0.55, 66 + i * 8);
    line(1280 + i * 0.55, 58 + i * 8, 1280 - i * 0.55, 66 + i * 8);
  }
  line(1280, 32, 1280, 180);
  line(1280, 72, 1330, 72);
  line(1330, 72, 1330, 49);
  line(1311, 49, 1349, 49);
  for (let x of [1307, 1345]) g.fillRect(x, 45, 10, 9);
  line(1280, 105, 1238, 105);
  g.fillRect(1223, 86, 30, 26);
  line(1280, 120, 1200, 230);
  line(1280, 120, 1360, 220);
  g.fillStyle = "#ff947e";
  g.shadowColor = "red";
  g.shadowBlur = 10;
  g.fillRect(1277, 29, 6, 6);
  g.shadowBlur = 0;
  for (let x = 0; x < 1600; x += 5) {
    let y = 256 + 28 * Math.sin(x / 120) - rand() * 35;
    for (let i = 0; i < 8; i++) {
      g.fillStyle = "#0a1226";
      g.beginPath();
      g.moveTo(x, y + i * 7);
      g.lineTo(x - 3 - i, y + i * 7 + 18);
      g.lineTo(x + 3 + i, y + i * 7 + 18);
      g.fill();
    }
  }
}
