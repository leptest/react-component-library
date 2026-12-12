# Component library demo

Run `yarn install --frozen-lockfile` and `yarn example` from the repository root.
The demo imports the built library through its package exports and shares the
root dependencies and lockfile. Run `yarn start` in a second terminal to
rebuild the library as you edit its source.

Run `yarn test:build` to type-check and build both projects. The static demo
is written to `example/build/`.
