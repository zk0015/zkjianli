/** 生成星形爆炸贴纸的多边形 points 字符串 */
export function burstPoints(spikes = 14, outer = 92, inner = 70): string {
  const cx = 100
  const cy = 100
  const points: string[] = []
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (Math.PI * i) / spikes - Math.PI / 2
    points.push(
      `${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`,
    )
  }
  return points.join(' ')
}
