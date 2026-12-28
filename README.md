# Sartell vlab

A mobile engineering-analysis prototype. The first version is a DC Ohm's law
and power calculator: enter any two of voltage, current, resistance, and power
to solve for the remaining two.

The app includes staged-result feedback, input validation, a clear/reset action,
and accessible field labels for the four circuit values.

## Run locally

1. Install Node.js and npm.
2. From the repository directory, run `npm install`.
3. Run `npm start` and open the project in Expo Go, or use `npm run android` /
   `npm run ios` with a configured simulator.
4. Run `npm test` for calculator unit tests and `npm run typecheck` to check the
   TypeScript source.

This prototype is for educational and staging use. Verify calculations before
using them for engineering decisions.
