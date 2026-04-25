export type MarkdownSample = {
  id: string
  title: string
  description: string
  markdown: string
}

export const markdownSamples: MarkdownSample[] = [
  {
    id: 'adjacent-emphasis',
    title: 'Adjacent emphasis',
    description: 'Bold markers touching CJK text and punctuation.',
    markdown: `# Adjacent emphasis

紧贴中文**加粗**也应该正常显示，emoji前后**也许**没有空格。

This line mixes English**bold**text and punctuation: hello,**world**!`,
  },
  {
    id: 'unfinished-emphasis',
    title: 'Unclosed formatting',
    description: 'Broken emphasis copied from a streaming response.',
    markdown: `# Broken emphasis

**这个加粗没有闭合

- list item one
- list item two with _half italics

The renderer should keep going instead of collapsing.`,
  },
  {
    id: 'partial-code-fence',
    title: 'Partial code fence',
    description: 'An incomplete code block arriving mid-stream.',
    markdown: ['# Partial code fence', '', '```ts', "const status = 'streaming'", 'function render(value: string) {', '  return value.trim()', '}', '', 'Still waiting for the closing fence...'].join('\n'),
  },
]

export function buildStreamFrames(markdown: string, chunkSize = 12): string[] {
  if (!markdown) {
    return ['']
  }

  const size = Math.max(1, chunkSize)
  const frames: string[] = []

  for (let index = size; index < markdown.length; index += size) {
    frames.push(markdown.slice(0, index))
  }

  if (frames.at(-1) !== markdown) {
    frames.push(markdown)
  }

  return frames
}
