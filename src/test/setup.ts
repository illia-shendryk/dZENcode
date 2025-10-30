import '@testing-library/jest-dom'
import { expect, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// Очистка после каждого теста
afterEach(() => {
  cleanup()
})

// Мокируем fetch API для тестов
global.fetch = vi.fn()

// Мокируем WebSocket для тестов
global.WebSocket = vi.fn() as any
