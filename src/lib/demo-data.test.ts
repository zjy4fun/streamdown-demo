import { describe, expect, it } from 'vitest'
import { buildStreamFrames, markdownSamples } from './demo-data'

describe('markdownSamples', () => {
  it('contains intentionally messy markdown examples', () => {
    expect(markdownSamples.length).toBeGreaterThanOrEqual(3)

    const joined = markdownSamples.map((sample) => sample.markdown).join('\n')

    expect(joined).toContain('紧贴中文**加粗**也应该正常显示')
    expect(joined).toContain('**这个加粗没有闭合')
    expect(joined).toContain('```ts')
  })
})

describe('buildStreamFrames', () => {
  it('builds progressive frames that finish on the full markdown', () => {
    const input = '# Demo\n\nHello **world**\n'
    const frames = buildStreamFrames(input, 6)

    expect(frames.length).toBeGreaterThan(1)
    expect(frames[0].length).toBeGreaterThan(0)
    expect(frames.at(-1)).toBe(input)

    for (let index = 1; index < frames.length; index += 1) {
      expect(frames[index].length).toBeGreaterThan(frames[index - 1].length)
      expect(input.startsWith(frames[index])).toBe(true)
    }
  })
})
