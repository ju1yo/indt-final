export function sum(a: number, b: number) {
  return a + b
}

test('sum', () => {
  expect(sum(2, 3)).toBe(5)
})

export function multiply(a: number, b: number) {
  return a * b
}

test('multiply', () => {
  expect(multiply(2, 3)).toBe(6)
})

export async function getUser() {
  return { id: 1, name: 'João' }
}

test('get user', async () => {
  const user = await getUser()
  expect(user.id).toBe(1)
  expect(user.name).toBe('João')
})

const fetchData = jest.fn()

fetchData.mockReturnValue({ id: 1, name: 'Maria' })

test('mock', () => {
  const result = fetchData()
  expect(result.name).toBe('Maria')
  expect(fetchData).toHaveBeenCalled()
})

import { TestBed } from '@angular/core/testing'
import { MyComponent } from './my.component'

describe('MyComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MyComponent]
    }).compileComponents()
  })

  it('create', () => {
    const fixture = TestBed.createComponent(MyComponent)
    expect(fixture.componentInstance).toBeTruthy()
  })
})

describe('login', () => {
  it('works', () => {
    cy.visit('/login')

    cy.get('input[name=email]').type('teste@email.com')
    cy.get('input[name=password]').type('123456')

    cy.get('button[type=submit]').click()

    cy.url().should('include', '/dashboard')
  })
})