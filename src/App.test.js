import { act, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import App from './App'

jest.mock('@emailjs/browser', () => ({ sendForm: jest.fn() }))

beforeEach(() => {
  window.scrollTo = jest.fn()
  emailjs.sendForm.mockReset()
})

const renderRoute = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  )

test('navigates from the introduction to substantive project details', () => {
  renderRoute()
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
    'Hi, I’m Isaac.'
  )
  fireEvent.click(screen.getByRole('link', { name: 'Explore my work' }))
  expect(
    screen.getByRole('heading', { name: 'Hitachi Energy' })
  ).toBeInTheDocument()
  expect(
    screen.getByRole('heading', { name: 'NC State · WISN Lab' })
  ).toBeInTheDocument()
  expect(
    screen.getByRole('heading', { name: 'Schaeffler Group USA' })
  ).toBeInTheDocument()
  expect(screen.getByText(/Reworked complex MySQL/)).toBeInTheDocument()
  expect(screen.getByRole('main')).toHaveFocus()
})

test('distinguishes expected credentials from earned credentials', () => {
  renderRoute('/about')
  expect(
    screen.getByText(/Expected December 2026 · GPA 3.5/)
  ).toBeInTheDocument()
  expect(screen.getByText('Earned July 2026')).toBeInTheDocument()
  expect(screen.getByText('Expected December 2026')).toBeInTheDocument()
})

test('mobile menu exposes state, closes on escape and returns focus', () => {
  renderRoute()
  const toggle = screen.getByRole('button', { name: 'Open navigation' })
  fireEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(toggle, { key: 'Escape' })
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  expect(toggle).toHaveFocus()
})

const fillContactForm = () => {
  fireEvent.change(screen.getByLabelText('Name'), {
    target: { value: 'Test Visitor' },
  })
  fireEvent.change(screen.getByLabelText('Email'), {
    target: { value: 'visitor@example.com' },
  })
  fireEvent.change(screen.getByLabelText('Subject'), {
    target: { value: 'Project inquiry' },
  })
  fireEvent.change(screen.getByLabelText('Message'), {
    target: { value: 'Let’s discuss a project.' },
  })
}

test('contact prevents duplicate submissions and reports success without a reload', async () => {
  let resolveSend
  emailjs.sendForm.mockReturnValue(
    new Promise((resolve) => {
      resolveSend = resolve
    })
  )
  renderRoute('/contact')
  fillContactForm()
  fireEvent.submit(screen.getByRole('form', { name: 'Send a message' }))
  expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled()
  fireEvent.submit(screen.getByRole('form', { name: 'Send a message' }))
  expect(emailjs.sendForm).toHaveBeenCalledTimes(1)
  await act(async () => resolveSend())
  expect(screen.getByRole('status')).toHaveTextContent(
    'Your message has been sent.'
  )
  expect(screen.getByLabelText('Message')).toHaveValue('')
})

test('failed contact submission preserves the draft and offers direct email', async () => {
  emailjs.sendForm.mockRejectedValue(new Error('Network unavailable'))
  renderRoute('/contact')
  fillContactForm()
  fireEvent.submit(screen.getByRole('form', { name: 'Send a message' }))
  expect(
    await screen.findByRole('link', { name: 'email me directly' })
  ).toHaveAttribute('href', 'mailto:j.isaac.adams@icloud.com')
  expect(screen.getByLabelText('Message')).toHaveValue(
    'Let’s discuss a project.'
  )
  expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled()
})

test('unknown routes provide a way home', () => {
  renderRoute('/missing-page')
  expect(screen.getByText('404 / Page not found')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute(
    'href',
    '/'
  )
})
