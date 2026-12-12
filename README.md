# @leptest/rcl

> Made with create-react-library

[![NPM](https://img.shields.io/npm/v/@leptest/rcl.svg)](https://www.npmjs.com/package/@leptest/rcl)

## Install

Use matching versions of React and React DOM (18.2 or later in the 18.x series, or 19.x).

```bash
npm install --save @leptest/rcl
```

## Usage

```tsx
import { MagicButton, SpecialPanel } from '@leptest/rcl'

function Example() {
  return (
    <>
      <SpecialPanel text='Welcome' />
      <MagicButton type='text/html'>Open</MagicButton>
    </>
  )
}
```

## Development

Use the Node version in `.nvmrc` and Yarn Classic. Run these commands from the
repository root.

- `yarn install --frozen-lockfile` installs the library and demo dependencies.
- `yarn test` runs linting, rendering tests, type checks and both production builds.
- `yarn example` builds the library and serves the [demo](example/README.md).
- `yarn start` watches the library source and rebuilds the package.

## License

MIT © [leptest](https://github.com/leptest)
