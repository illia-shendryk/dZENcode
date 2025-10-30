import { describe, it, expect } from 'vitest'
import reducer, {
  setWsConnected,
  setWsError,
  setOnlineUsersCount,
} from './uiSlice'

describe('uiSlice', () => {
  const initialState = {
    wsConnected: false,
    wsError: null,
    onlineUsersCount: 0,
  }

  describe('reducers', () => {
    it('should handle setWsConnected', () => {
      const state = reducer(initialState, setWsConnected(true))

      expect(state.wsConnected).toBe(true)
      expect(state.wsError).toBe(null)
    })

    it('should clear error when connection is established', () => {
      const stateWithError = {
        ...initialState,
        wsError: 'Connection error',
      }
      const state = reducer(stateWithError, setWsConnected(true))

      expect(state.wsConnected).toBe(true)
      expect(state.wsError).toBe(null)
    })

    it('should handle setWsConnected to false', () => {
      const connectedState = {
        ...initialState,
        wsConnected: true,
      }
      const state = reducer(connectedState, setWsConnected(false))

      expect(state.wsConnected).toBe(false)
    })

    it('should handle setWsError', () => {
      const errorMessage = 'Connection failed'
      const state = reducer(initialState, setWsError(errorMessage))

      expect(state.wsError).toBe(errorMessage)
    })

    it('should handle setWsError with null', () => {
      const stateWithError = {
        ...initialState,
        wsError: 'Error',
      }
      const state = reducer(stateWithError, setWsError(null))

      expect(state.wsError).toBe(null)
    })

    it('should handle setOnlineUsersCount', () => {
      const state = reducer(initialState, setOnlineUsersCount(5))

      expect(state.onlineUsersCount).toBe(5)
    })

    it('should handle setOnlineUsersCount with zero', () => {
      const stateWithUsers = {
        ...initialState,
        onlineUsersCount: 10,
      }
      const state = reducer(stateWithUsers, setOnlineUsersCount(0))

      expect(state.onlineUsersCount).toBe(0)
    })
  })

  describe('initial state', () => {
    it('should return initial state when passed undefined', () => {
      const state = reducer(undefined, { type: 'unknown' })

      expect(state).toEqual(initialState)
    })
  })
})
