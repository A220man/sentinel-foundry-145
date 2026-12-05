// Mode command validation: unknown spellings must be rejected, not treated as
// "already set", and accepted spellings must be normalized before persisting.

const fs = require('fs')
const os = require('os')
const path = require('path')
const { handleModeCommand, setDefaultMode, getDefaultMode, readMode } = require('../hooks/ponytail-mode-tracker')

let dir
beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ponytail-mode-'))
})
afterEach(() => {
  fs.rmSync(dir, { recursive: true, force: true })
})

describe('handleModeCommand validation', () => {
  test('rejects an unknown mode without writing it', () => {
    const result = handleModeCommand({ configDir: dir, mode: 'turbo', host: 'claude-code' })
    expect(result.mode).toBe('off')
    expect(result.message).toMatch(/^Invalid mode: turbo/)
    expect(readMode(dir)).toBe('off')
  })

  test('accepts a differently-cased spelling of the active mode', () => {
    handleModeCommand({ configDir: dir, mode: 'full', host: 'claude-code' })
    const result = handleModeCommand({ configDir: dir, mode: ' FULL ', host: 'claude-code' })
    expect(result.mode).toBe('full')
    expect(result.message).toBe('Already in full mode')
    expect(readMode(dir)).toBe('full')
  })

  test('normalizes surrounding whitespace and case before writing', () => {
    const result = handleModeCommand({ configDir: dir, mode: '  Ultra ', host: 'claude-code' })
    expect(result.mode).toBe('ultra')
    expect(readMode(dir)).toBe('ultra')
  })

  test('empty string queries the current mode instead of writing', () => {
    handleModeCommand({ configDir: dir, mode: 'lite', host: 'claude-code' })
    const result = handleModeCommand({ configDir: dir, mode: '', host: 'claude-code' })
    expect(result.mode).toBe('lite')
    expect(result.message).toBe('Current mode: lite')
    expect(readMode(dir)).toBe('lite')
  })
})

describe('setDefaultMode validation', () => {
  test('rejects an unknown default mode', () => {
    expect(() => setDefaultMode(dir, 'nope')).toThrow(/^Invalid mode: nope/)
    expect(fs.existsSync(path.join(dir, '.ponytail-default'))).toBe(false)
  })

  test('normalizes the stored default and reads it back', () => {
    setDefaultMode(dir, ' Full ')
    expect(fs.readFileSync(path.join(dir, '.ponytail-default'), 'utf-8')).toBe('full')
    expect(getDefaultMode(dir)).toBe('full')
  })
})
