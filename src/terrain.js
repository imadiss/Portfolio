// Parallel slices through a height field. Draw the farthest ridge first.
const hill = (x, y, cx, cy, width, depth) =>
  Math.exp(-(((x-cx)/width)**2 + ((y-cy)/depth)**2))

export function ridge(i) {
  const t = i / 104
  const points = []
  for (let j = 0; j <= 200; j++) {
    const x = j / 200
    const elevation =
      189 * hill(x,t,.59-.16*t,.23,.134,.31) +
      93 * hill(x,t,.28+.10*t,.43,.128,.26) +
      108 * hill(x,t,.81-.10*t,.56,.14,.27) +
      54 * hill(x,t,.56,.8,.19,.15)
    const ripple = 8*Math.sin(23*x+6*t) + 6*Math.sin(41*x-8*t) + 3*Math.cos(57*x+7*t)
    const y = 201 + t*154 - elevation + 23*Math.cos(x*6.28+.9*t) + ripple
    points.push([Math.round(34+534*x+54*(t-.5)), Math.round(y*10)/10])
  }
  return points
}

export const paths = Array.from({length:105},(_,i) => 'M'+ridge(i).join('L'))
