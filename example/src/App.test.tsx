import { render } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from './App'

it('renders both library components', () => {
  const view = render(<App />)
  expect(
    view.getByRole('heading', { name: /Create React Library/ })
  ).toBeTruthy()
  expect(view.getByRole('link', { name: /Magic Button Text/ })).toBeTruthy()
  view.unmount()
})
