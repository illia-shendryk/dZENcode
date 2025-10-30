import { describe, it, expect, beforeEach, vi } from 'vitest'
import reducer, {
  setArrivals,
  addArrival,
  updateArrivalLocal,
  removeArrival,
  clearError,
  fetchArrivals,
  createArrival,
  updateArrival,
  deleteArrival,
} from './arrivalsSlice'
import type { Arrival } from '@/types/Interfaces'

describe('arrivalsSlice', () => {
  const mockArrival: Arrival = {
    id: 1,
    name: 'Test Arrival',
    productCount: 10,
    date: Date.now(),
    total: 1000,
  }

  const initialState = {
    items: [],
    loading: false,
    error: null,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('reducers', () => {
    it('should handle setArrivals', () => {
      const arrivals = [mockArrival]
      const state = reducer(initialState, setArrivals(arrivals))

      expect(state.items).toEqual(arrivals)
      expect(state.loading).toBe(false)
      expect(state.error).toBe(null)
    })

    it('should handle addArrival', () => {
      const state = reducer(initialState, addArrival(mockArrival))

      expect(state.items).toHaveLength(1)
      expect(state.items[0]).toEqual(mockArrival)
    })

    it('should not add duplicate arrival', () => {
      const stateWithArrival = {
        ...initialState,
        items: [mockArrival],
      }
      const state = reducer(stateWithArrival, addArrival(mockArrival))

      expect(state.items).toHaveLength(1)
    })

    it('should handle updateArrivalLocal', () => {
      const stateWithArrival = {
        ...initialState,
        items: [mockArrival],
      }
      const updatedArrival = { ...mockArrival, name: 'Updated Arrival' }
      const state = reducer(stateWithArrival, updateArrivalLocal(updatedArrival))

      expect(state.items[0].name).toBe('Updated Arrival')
    })

    it('should handle removeArrival', () => {
      const stateWithArrival = {
        ...initialState,
        items: [mockArrival],
      }
      const state = reducer(stateWithArrival, removeArrival(mockArrival.id))

      expect(state.items).toHaveLength(0)
    })

    it('should handle clearError', () => {
      const stateWithError = {
        ...initialState,
        error: 'Test error',
      }
      const state = reducer(stateWithError, clearError())

      expect(state.error).toBe(null)
    })
  })

  describe('fetchArrivals async thunk', () => {
    it('should handle fetchArrivals.pending', () => {
      const state = reducer(initialState, fetchArrivals.pending('', undefined))

      expect(state.loading).toBe(true)
      expect(state.error).toBe(null)
    })

    it('should handle fetchArrivals.fulfilled', () => {
      const arrivals = [mockArrival]
      const state = reducer(
        initialState,
        fetchArrivals.fulfilled(arrivals, '', undefined)
      )

      expect(state.items).toEqual(arrivals)
      expect(state.loading).toBe(false)
    })

    it('should handle fetchArrivals.rejected', () => {
      const error = new Error('Failed to fetch arrivals')
      const state = reducer(
        initialState,
        fetchArrivals.rejected(error, '', undefined)
      )

      expect(state.loading).toBe(false)
      expect(state.error).toBe('Failed to fetch arrivals')
    })
  })

  describe('createArrival async thunk', () => {
    it('should handle createArrival.pending', () => {
      const state = reducer(
        initialState,
        createArrival.pending('', { name: 'Test', productCount: 0, date: 0, total: 0 })
      )

      expect(state.loading).toBe(true)
      expect(state.error).toBe(null)
    })

    it('should handle createArrival.fulfilled', () => {
      const state = reducer(
        initialState,
        createArrival.fulfilled(mockArrival, '', { name: 'Test', productCount: 0, date: 0, total: 0 })
      )

      expect(state.loading).toBe(false)
    })

    it('should handle createArrival.rejected', () => {
      const error = new Error('Failed to create arrival')
      const state = reducer(
        initialState,
        createArrival.rejected(error, '', { name: 'Test', productCount: 0, date: 0, total: 0 })
      )

      expect(state.loading).toBe(false)
      expect(state.error).toBe('Failed to create arrival')
    })
  })

  describe('updateArrival async thunk', () => {
    it('should handle updateArrival.pending', () => {
      const state = reducer(
        initialState,
        updateArrival.pending('', { id: 1, updates: {} })
      )

      expect(state.loading).toBe(true)
      expect(state.error).toBe(null)
    })

    it('should handle updateArrival.fulfilled', () => {
      const stateWithArrival = {
        ...initialState,
        items: [mockArrival],
      }
      const updatedArrival = { ...mockArrival, name: 'Updated' }
      const state = reducer(
        stateWithArrival,
        updateArrival.fulfilled(updatedArrival, '', { id: 1, updates: { name: 'Updated' } })
      )

      expect(state.items[0].name).toBe('Updated')
      expect(state.loading).toBe(false)
    })

    it('should handle updateArrival.rejected', () => {
      const error = new Error('Failed to update arrival')
      const state = reducer(
        initialState,
        updateArrival.rejected(error, '', { id: 1, updates: {} })
      )

      expect(state.loading).toBe(false)
      expect(state.error).toBe('Failed to update arrival')
    })
  })

  describe('deleteArrival async thunk', () => {
    it('should handle deleteArrival.pending', () => {
      const state = reducer(
        initialState,
        deleteArrival.pending('', 1)
      )

      expect(state.loading).toBe(true)
      expect(state.error).toBe(null)
    })

    it('should handle deleteArrival.fulfilled', () => {
      const stateWithArrival = {
        ...initialState,
        items: [mockArrival],
      }
      const state = reducer(
        stateWithArrival,
        deleteArrival.fulfilled(mockArrival.id, '', mockArrival.id)
      )

      expect(state.items).toHaveLength(0)
      expect(state.loading).toBe(false)
    })

    it('should handle deleteArrival.rejected', () => {
      const error = new Error('Failed to delete arrival')
      const state = reducer(
        initialState,
        deleteArrival.rejected(error, '', 1)
      )

      expect(state.loading).toBe(false)
      expect(state.error).toBe('Failed to delete arrival')
    })
  })
})
