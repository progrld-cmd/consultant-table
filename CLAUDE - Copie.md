# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a WeWeb custom element component. WeWeb is a no-code/low-code web application builder, and this repository contains a reusable UI element that can be added to WeWeb projects.

## Commands

```bash
# Install dependencies
npm i

# Serve locally for development (replace PORT with desired port number)
npm run serve --port=[PORT]

# Build for release (replace my-element with your element name)
npm run build --name=my-element
```

## Architecture

- **src/wwElement.vue** - Main Vue component that renders the custom element. Receives configuration via `content` prop.
- **ww-config.js** - Defines editor settings and configurable properties that appear in the WeWeb editor panel. Properties defined here are passed to the component via `content` prop.

## WeWeb Element Pattern

Properties defined in `ww-config.js` are accessed in the Vue component through `this.content.[propertyName]`. The config uses a structure with `label` (localized strings), `type` (e.g., "Color"), and `defaultValue`.
