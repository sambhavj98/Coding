# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static frontend web app for a mobile-style event creation/RSVP page. No build tools, bundler, or package manager — just plain HTML/CSS/JS.

## Development

Open `index.html` directly in a browser to run. No build step or dev server required.

## Architecture

- **index.html** — Page structure (event form with image upload, date picker, RSVP buttons, host actions)
- **styles.css** — Mobile-first layout (max-width 480px), gradient background, glassmorphism effects using `rgba` + `backdrop-filter`
- **script.js** — Vanilla JS with a single `DOMContentLoaded` listener handling: image upload via FileReader, event title placeholder behavior, and RSVP button toggle (mutual exclusion via `active` class)
