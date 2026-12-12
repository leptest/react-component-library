import { render } from '@testing-library/react'
import { expect, it } from 'vitest'
import { MagicButton } from './index'

it('renders the button as a link with the supplied content and type', () => {
  const view = render(<MagicButton type='text/html'>Open</MagicButton>)
  const link = view.getByRole('link', { name: /Open/ })
  expect(link.getAttribute('href')).toBe('/my-page')
  expect(link.getAttribute('type')).toBe('text/html')
  view.unmount()
})
