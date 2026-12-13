import { beforeEach, describe, expect, it, jest } from '@jest/globals'

const validateSyncMock = jest.fn()

jest.unstable_mockModule('class-validator', () => ({
  validateSync: validateSyncMock,
}))

const { ClassValidatorFields } = await import('../../class-validator-fields.js')

class StubClassValidatorFields extends ClassValidatorFields<{
  field: string
}> {}

describe('ClassValidatorFields unit tests', () => {
  beforeEach(() => {
    validateSyncMock.mockReset()
  })

  it('Should initialize errors and validatedData variables with null', () => {
    const sut = new StubClassValidatorFields()

    expect(sut.errors).toMatchObject({})
    expect(sut.validatedData).toMatchObject({})
  })

  it('Should validate with errors', () => {
    const spyValidateSync = validateSyncMock.mockReturnValue([
      {
        property: 'field',
        constraints: {
          isRequired: 'test error',
        },
      },
    ])

    const sut = new StubClassValidatorFields()

    expect(sut.validate(null)).toBeFalsy()
    expect(spyValidateSync).toHaveBeenCalled()
    expect(sut.validatedData).toMatchObject({})
    expect(sut.errors).toStrictEqual({
      field: ['test error'],
    })
  })

  it('Should validate without errors', () => {
    const spyValidateSync = validateSyncMock.mockReturnValue([])

    const sut = new StubClassValidatorFields()

    expect(sut.validate({ field: 'value' })).toBeTruthy()
    expect(spyValidateSync).toHaveBeenCalled()
    expect(sut.validatedData).toStrictEqual({ field: 'value' })
    expect(sut.errors).toMatchObject({})
  })
})
