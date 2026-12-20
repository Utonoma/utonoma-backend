import { jest, describe, it, expect } from '@jest/globals'
import request from 'supertest'
import { app } from '../app.js'

jest.mock('../../shared/utils/sanitizeHtml.utils.js', () => ({
  sanitizeHtml: jest.fn((html: string) => html)
}))

describe('POST /upload-content/create-upload-session', () => {
  it('should create a new upload session', async () => {

    const response = await request(app)
      .post('/upload-content/create-upload-session')
      .send({
        creatorAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e'
      })


    expect(response.status).toBe(200)

    expect(response.body).toEqual({
      data: {
        uploadSessionId: expect.any(String)
      }
    })
  })
})