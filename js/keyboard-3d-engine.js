/**
 * Shri Raghav Tech - 3D Mechanical Keyboard Customizer Engine
 * Photorealistic PBR Detailing, Procedural Textures, Dual-Canvas Shine-Through,
 * Keycap Profiles & Interactive Scene Background Controller
 */

(function(window) {
  'use strict';

  // --- Keycap Physical Profiles ---
  const KEY_PROFILES = {
    'cherry': {
      name: 'Cherry Profile',
      heightMm: '9.4mm',
      desc: 'Enthusiast gold standard. Low-medium sculpted height with cylindrical dish tops for maximum finger agility.',
      keyDepth: 0.95,
      dishDepth: 0.12,
      bevelThickness: 0.12,
      travelMm: 0.38,
      roughness: 0.38
    },
    'oem': {
      name: 'OEM Profile',
      heightMm: '11.9mm',
      desc: 'Standard commercial mechanical height. Taller sculpting with an aggressive row rake.',
      keyDepth: 1.22,
      dishDepth: 0.15,
      bevelThickness: 0.14,
      travelMm: 0.42,
      roughness: 0.40
    },
    'sa': {
      name: 'SA Profile',
      heightMm: '16.5mm',
      desc: 'High-profile spherical retro sculpt. Deep ball scoops with hefty thocky acoustic resonance.',
      keyDepth: 1.68,
      dishDepth: 0.22,
      bevelThickness: 0.18,
      travelMm: 0.48,
      roughness: 0.28
    },
    'xda': {
      name: 'XDA Profile',
      heightMm: '9.0mm',
      desc: 'Uniform flat profile across all rows. Wide spherical concave scoops for clean, modern ergonomics.',
      keyDepth: 0.90,
      dishDepth: 0.14,
      bevelThickness: 0.11,
      travelMm: 0.35,
      roughness: 0.42
    },
    'low-profile': {
      name: 'Low Profile',
      heightMm: '5.2mm',
      desc: 'Ultra-slim mechanical switches. Flat low-profile keycaps with ultra-short travel for lightning reflexes.',
      keyDepth: 0.52,
      dishDepth: 0.06,
      bevelThickness: 0.08,
      travelMm: 0.22,
      roughness: 0.35
    }
  };

  // --- Layout Matrix Definitions ---
  const KEYBOARD_LAYOUTS = {
    '100': {
      name: '100% Full Size',
      keyCount: 104,
      desc: 'Standard ANSI full-size layout with function row, navigation cluster, and full numeric keypad.',
      dimensions: '445 × 138 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { width: 1, type: 'spacer' },
          { code: 'F1', label: 'F1', width: 1, type: 'mod' },
          { code: 'F2', label: 'F2', width: 1, type: 'mod' },
          { code: 'F3', label: 'F3', width: 1, type: 'mod' },
          { code: 'F4', label: 'F4', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'F5', label: 'F5', width: 1, type: 'mod' },
          { code: 'F6', label: 'F6', width: 1, type: 'mod' },
          { code: 'F7', label: 'F7', width: 1, type: 'mod' },
          { code: 'F8', label: 'F8', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'F9', label: 'F9', width: 1, type: 'mod' },
          { code: 'F10', label: 'F10', width: 1, type: 'mod' },
          { code: 'F11', label: 'F11', width: 1, type: 'mod' },
          { code: 'F12', label: 'F12', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'PrintScreen', label: 'PRT', width: 1, type: 'mod' },
          { code: 'ScrollLock', label: 'SCR', width: 1, type: 'mod' },
          { code: 'Pause', label: 'PAU', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { width: 4, type: 'spacer' }
        ],
        [
          { code: 'Backquote', label: '~', subLabel: '`', width: 1, type: 'alpha' },
          { code: 'Digit1', label: '!', subLabel: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '@', subLabel: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '#', subLabel: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '$', subLabel: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '%', subLabel: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '^', subLabel: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '&', subLabel: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '*', subLabel: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '(', subLabel: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: ')', subLabel: '0', width: 1, type: 'alpha' },
          { code: 'Minus', label: '_', subLabel: '-', width: 1, type: 'alpha' },
          { code: 'Equal', label: '+', subLabel: '=', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACKSPACE', width: 2, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'Insert', label: 'INS', width: 1, type: 'mod' },
          { code: 'Home', label: 'HOME', width: 1, type: 'mod' },
          { code: 'PageUp', label: 'PGUP', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'NumLock', label: 'NUM', width: 1, type: 'mod' },
          { code: 'NumpadDivide', label: '/', width: 1, type: 'mod' },
          { code: 'NumpadMultiply', label: '*', width: 1, type: 'mod' },
          { code: 'NumpadSubtract', label: '-', width: 1, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.5, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'BracketLeft', label: '{', subLabel: '[', width: 1, type: 'alpha' },
          { code: 'BracketRight', label: '}', subLabel: ']', width: 1, type: 'alpha' },
          { code: 'Backslash', label: '|', subLabel: '\\', width: 1.5, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'Delete', label: 'DEL', width: 1, type: 'mod' },
          { code: 'End', label: 'END', width: 1, type: 'mod' },
          { code: 'PageDown', label: 'PGDN', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'Numpad7', label: '7', width: 1, type: 'alpha' },
          { code: 'Numpad8', label: '8', width: 1, type: 'alpha' },
          { code: 'Numpad9', label: '9', width: 1, type: 'alpha' },
          { code: 'NumpadAdd', label: '+', width: 1, height: 2, type: 'mod' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.75, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Semicolon', label: ':', subLabel: ';', width: 1, type: 'alpha' },
          { code: 'Quote', label: '"', subLabel: '\'', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' },
          { width: 4, type: 'spacer' },
          { code: 'Numpad4', label: '4', width: 1, type: 'alpha' },
          { code: 'Numpad5', label: '5', width: 1, type: 'alpha' },
          { code: 'Numpad6', label: '6', width: 1, type: 'alpha' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 2.25, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: '<', subLabel: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '>', subLabel: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '?', subLabel: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 2.75, type: 'mod' },
          { width: 1.5, type: 'spacer' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' },
          { width: 1.5, type: 'spacer' },
          { code: 'Numpad1', label: '1', width: 1, type: 'alpha' },
          { code: 'Numpad2', label: '2', width: 1, type: 'alpha' },
          { code: 'Numpad3', label: '3', width: 1, type: 'alpha' },
          { code: 'NumpadEnter', label: 'ENT', width: 1, height: 2, type: 'accent' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'MetaLeft', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: '', width: 6.25, type: 'space' },
          { code: 'AltRight', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'MetaRight', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'ContextMenu', label: 'APP', width: 1.25, type: 'mod' },
          { code: 'ControlRight', label: 'CTRL', width: 1.25, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' },
          { width: 0.5, type: 'spacer' },
          { code: 'Numpad0', label: '0', width: 2, type: 'alpha' },
          { code: 'NumpadDecimal', label: '.', width: 1, type: 'alpha' }
        ]
      ]
    },

    '96': {
      name: '96% Compact Full',
      keyCount: 96,
      desc: 'High-density condensed full layout preserving all numpad keys and arrow cluster with zero dead space.',
      dimensions: '380 × 135 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { code: 'F1', label: 'F1', width: 1, type: 'mod' },
          { code: 'F2', label: 'F2', width: 1, type: 'mod' },
          { code: 'F3', label: 'F3', width: 1, type: 'mod' },
          { code: 'F4', label: 'F4', width: 1, type: 'mod' },
          { code: 'F5', label: 'F5', width: 1, type: 'mod' },
          { code: 'F6', label: 'F6', width: 1, type: 'mod' },
          { code: 'F7', label: 'F7', width: 1, type: 'mod' },
          { code: 'F8', label: 'F8', width: 1, type: 'mod' },
          { code: 'F9', label: 'F9', width: 1, type: 'mod' },
          { code: 'F10', label: 'F10', width: 1, type: 'mod' },
          { code: 'F11', label: 'F11', width: 1, type: 'mod' },
          { code: 'F12', label: 'F12', width: 1, type: 'mod' },
          { code: 'Delete', label: 'DEL', width: 1, type: 'mod' },
          { code: 'NumLock', label: 'NUM', width: 1, type: 'mod' },
          { code: 'NumpadDivide', label: '/', width: 1, type: 'mod' },
          { code: 'NumpadMultiply', label: '*', width: 1, type: 'mod' },
          { code: 'NumpadSubtract', label: '-', width: 1, type: 'mod' }
        ],
        [
          { code: 'Backquote', label: '~', subLabel: '`', width: 1, type: 'alpha' },
          { code: 'Digit1', label: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: '0', width: 1, type: 'alpha' },
          { code: 'Minus', label: '-', width: 1, type: 'alpha' },
          { code: 'Equal', label: '=', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACK', width: 2, type: 'mod' },
          { code: 'Numpad7', label: '7', width: 1, type: 'alpha' },
          { code: 'Numpad8', label: '8', width: 1, type: 'alpha' },
          { code: 'Numpad9', label: '9', width: 1, type: 'alpha' },
          { code: 'NumpadAdd', label: '+', width: 1, height: 2, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.5, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'BracketLeft', label: '[', width: 1, type: 'alpha' },
          { code: 'BracketRight', label: ']', width: 1, type: 'alpha' },
          { code: 'Backslash', label: '\\', width: 1.5, type: 'mod' },
          { code: 'Numpad4', label: '4', width: 1, type: 'alpha' },
          { code: 'Numpad5', label: '5', width: 1, type: 'alpha' },
          { code: 'Numpad6', label: '6', width: 1, type: 'alpha' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.75, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Semicolon', label: ';', width: 1, type: 'alpha' },
          { code: 'Quote', label: '\'', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' },
          { code: 'Numpad1', label: '1', width: 1, type: 'alpha' },
          { code: 'Numpad2', label: '2', width: 1, type: 'alpha' },
          { code: 'Numpad3', label: '3', width: 1, type: 'alpha' },
          { code: 'NumpadEnter', label: 'ENT', width: 1, height: 2, type: 'accent' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 2.25, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 1.75, type: 'mod' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' },
          { code: 'Numpad0', label: '0', width: 1, type: 'alpha' },
          { code: 'NumpadDecimal', label: '.', width: 1, type: 'alpha' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'MetaLeft', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: '', width: 6.25, type: 'space' },
          { code: 'AltRight', label: 'ALT', width: 1, type: 'mod' },
          { code: 'ControlRight', label: 'CTRL', width: 1, type: 'mod' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' },
          { code: 'PageDown', label: 'PGDN', width: 1, type: 'mod' },
          { code: 'PageUp', label: 'PGUP', width: 1, type: 'mod' }
        ]
      ]
    },

    '80': {
      name: '80% TKL (Tenkeyless)',
      keyCount: 87,
      desc: 'The gold standard esports and gaming layout. Drops the numeric keypad to liberate large desk space.',
      dimensions: '360 × 138 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { width: 1, type: 'spacer' },
          { code: 'F1', label: 'F1', width: 1, type: 'mod' },
          { code: 'F2', label: 'F2', width: 1, type: 'mod' },
          { code: 'F3', label: 'F3', width: 1, type: 'mod' },
          { code: 'F4', label: 'F4', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'F5', label: 'F5', width: 1, type: 'mod' },
          { code: 'F6', label: 'F6', width: 1, type: 'mod' },
          { code: 'F7', label: 'F7', width: 1, type: 'mod' },
          { code: 'F8', label: 'F8', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'F9', label: 'F9', width: 1, type: 'mod' },
          { code: 'F10', label: 'F10', width: 1, type: 'mod' },
          { code: 'F11', label: 'F11', width: 1, type: 'mod' },
          { code: 'F12', label: 'F12', width: 1, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'PrintScreen', label: 'PRT', width: 1, type: 'mod' },
          { code: 'ScrollLock', label: 'SCR', width: 1, type: 'mod' },
          { code: 'Pause', label: 'PAU', width: 1, type: 'mod' }
        ],
        [
          { code: 'Backquote', label: '~', subLabel: '`', width: 1, type: 'alpha' },
          { code: 'Digit1', label: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: '0', width: 1, type: 'alpha' },
          { code: 'Minus', label: '-', width: 1, type: 'alpha' },
          { code: 'Equal', label: '=', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACKSPACE', width: 2, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'Insert', label: 'INS', width: 1, type: 'mod' },
          { code: 'Home', label: 'HOME', width: 1, type: 'mod' },
          { code: 'PageUp', label: 'PGUP', width: 1, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.5, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'BracketLeft', label: '[', width: 1, type: 'alpha' },
          { code: 'BracketRight', label: ']', width: 1, type: 'alpha' },
          { code: 'Backslash', label: '\\', width: 1.5, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'Delete', label: 'DEL', width: 1, type: 'mod' },
          { code: 'End', label: 'END', width: 1, type: 'mod' },
          { code: 'PageDown', label: 'PGDN', width: 1, type: 'mod' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.75, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Semicolon', label: ';', width: 1, type: 'alpha' },
          { code: 'Quote', label: '\'', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 2.25, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 2.75, type: 'mod' },
          { width: 1.5, type: 'spacer' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'MetaLeft', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: '', width: 6.25, type: 'space' },
          { code: 'AltRight', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'MetaRight', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'ContextMenu', label: 'APP', width: 1.25, type: 'mod' },
          { code: 'ControlRight', label: 'CTRL', width: 1.25, type: 'mod' },
          { width: 0.5, type: 'spacer' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' }
        ]
      ]
    },

    '75': {
      name: '75% Compact',
      keyCount: 82,
      desc: 'The most popular custom enthusiast form factor. Tightly packed footprint with zero wasted space.',
      dimensions: '315 × 133 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { code: 'F1', label: 'F1', width: 1, type: 'mod' },
          { code: 'F2', label: 'F2', width: 1, type: 'mod' },
          { code: 'F3', label: 'F3', width: 1, type: 'mod' },
          { code: 'F4', label: 'F4', width: 1, type: 'mod' },
          { code: 'F5', label: 'F5', width: 1, type: 'mod' },
          { code: 'F6', label: 'F6', width: 1, type: 'mod' },
          { code: 'F7', label: 'F7', width: 1, type: 'mod' },
          { code: 'F8', label: 'F8', width: 1, type: 'mod' },
          { code: 'F9', label: 'F9', width: 1, type: 'mod' },
          { code: 'F10', label: 'F10', width: 1, type: 'mod' },
          { code: 'F11', label: 'F11', width: 1, type: 'mod' },
          { code: 'F12', label: 'F12', width: 1, type: 'mod' },
          { code: 'PrintScreen', label: 'PRT', width: 1, type: 'mod' },
          { code: 'Delete', label: 'DEL', width: 1, type: 'accent' }
        ],
        [
          { code: 'Backquote', label: '~', subLabel: '`', width: 1, type: 'alpha' },
          { code: 'Digit1', label: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: '0', width: 1, type: 'alpha' },
          { code: 'Minus', label: '-', width: 1, type: 'alpha' },
          { code: 'Equal', label: '=', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACK', width: 2, type: 'mod' },
          { code: 'Home', label: 'HOME', width: 1, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.5, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'BracketLeft', label: '[', width: 1, type: 'alpha' },
          { code: 'BracketRight', label: ']', width: 1, type: 'alpha' },
          { code: 'Backslash', label: '\\', width: 1.5, type: 'mod' },
          { code: 'PageUp', label: 'PGUP', width: 1, type: 'mod' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.75, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Semicolon', label: ';', width: 1, type: 'alpha' },
          { code: 'Quote', label: '\'', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' },
          { code: 'PageDown', label: 'PGDN', width: 1, type: 'mod' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 2.25, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 1.75, type: 'mod' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' },
          { code: 'End', label: 'END', width: 1, type: 'mod' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'MetaLeft', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: '', width: 6.25, type: 'space' },
          { code: 'AltRight', label: 'ALT', width: 1, type: 'mod' },
          { code: 'ControlRight', label: 'FN', width: 1, type: 'mod' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' }
        ]
      ]
    },

    '65': {
      name: '65% Compact',
      keyCount: 68,
      desc: 'Balanced minimalism. Dedicated physical arrow keys and primary navigation cluster without F-row.',
      dimensions: '310 × 106 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { code: 'Digit1', label: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: '0', width: 1, type: 'alpha' },
          { code: 'Minus', label: '-', width: 1, type: 'alpha' },
          { code: 'Equal', label: '=', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACK', width: 2, type: 'mod' },
          { code: 'Delete', label: 'DEL', width: 1, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.5, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'BracketLeft', label: '[', width: 1, type: 'alpha' },
          { code: 'BracketRight', label: ']', width: 1, type: 'alpha' },
          { code: 'Backslash', label: '\\', width: 1.5, type: 'mod' },
          { code: 'PageUp', label: 'PGUP', width: 1, type: 'mod' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.75, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Semicolon', label: ';', width: 1, type: 'alpha' },
          { code: 'Quote', label: '\'', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' },
          { code: 'PageDown', label: 'PGDN', width: 1, type: 'mod' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 2.25, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 1.75, type: 'mod' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' },
          { code: 'End', label: 'END', width: 1, type: 'mod' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'MetaLeft', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: '', width: 6.25, type: 'space' },
          { code: 'AltRight', label: 'ALT', width: 1, type: 'mod' },
          { code: 'ControlRight', label: 'FN', width: 1, type: 'mod' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' }
        ]
      ]
    },

    '60': {
      name: '60% Minimalist',
      keyCount: 62,
      desc: 'The pure aesthetic classic. Strips everything non-essential: function keys and arrows on FN layers.',
      dimensions: '290 × 104 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { code: 'Digit1', label: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: '0', width: 1, type: 'alpha' },
          { code: 'Minus', label: '-', width: 1, type: 'alpha' },
          { code: 'Equal', label: '=', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACKSPACE', width: 2, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.5, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'BracketLeft', label: '[', width: 1, type: 'alpha' },
          { code: 'BracketRight', label: ']', width: 1, type: 'alpha' },
          { code: 'Backslash', label: '\\', width: 1.5, type: 'mod' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.75, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Semicolon', label: ';', width: 1, type: 'alpha' },
          { code: 'Quote', label: '\'', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 2.25, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 2.75, type: 'mod' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'MetaLeft', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: '', width: 6.25, type: 'space' },
          { code: 'AltRight', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'MetaRight', label: 'WIN', width: 1.25, type: 'mod' },
          { code: 'ContextMenu', label: 'FN', width: 1.25, type: 'mod' },
          { code: 'ControlRight', label: 'CTRL', width: 1.25, type: 'mod' }
        ]
      ]
    },

    '50': {
      name: '50% Ultra-Compact',
      keyCount: 50,
      desc: 'Sub-compact layout with dedicated numbers/symbols, split spacebars, and quick-reach arrows.',
      dimensions: '260 × 90 mm',
      rows: [
        [
          { code: 'Escape', label: 'ESC', width: 1, type: 'accent' },
          { code: 'Digit1', label: '1', width: 1, type: 'alpha' },
          { code: 'Digit2', label: '2', width: 1, type: 'alpha' },
          { code: 'Digit3', label: '3', width: 1, type: 'alpha' },
          { code: 'Digit4', label: '4', width: 1, type: 'alpha' },
          { code: 'Digit5', label: '5', width: 1, type: 'alpha' },
          { code: 'Digit6', label: '6', width: 1, type: 'alpha' },
          { code: 'Digit7', label: '7', width: 1, type: 'alpha' },
          { code: 'Digit8', label: '8', width: 1, type: 'alpha' },
          { code: 'Digit9', label: '9', width: 1, type: 'alpha' },
          { code: 'Digit0', label: '0', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACK', width: 1.5, type: 'mod' }
        ],
        [
          { code: 'Tab', label: 'TAB', width: 1.25, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'Delete', label: 'DEL', width: 1.25, type: 'mod' }
        ],
        [
          { code: 'CapsLock', label: 'CAPS', width: 1.5, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2, type: 'accent' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 1.75, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' },
          { code: 'ShiftRight', label: 'SHIFT', width: 1.75, type: 'mod' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: 'SPACE', width: 3.5, type: 'space' },
          { code: 'ContextMenu', label: 'FN', width: 1.25, type: 'mod' },
          { code: 'AltRight', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' }
        ]
      ]
    },

    '40': {
      name: '40% Ortho / Compact',
      keyCount: 41,
      desc: 'Extremely pocketable 4-row ortholinear / staggered hybrid without number row.',
      dimensions: '235 × 84 mm',
      rows: [
        [
          { code: 'Tab', label: 'TAB', width: 1.25, type: 'mod' },
          { code: 'KeyQ', label: 'Q', width: 1, type: 'alpha' },
          { code: 'KeyW', label: 'W', width: 1, type: 'alpha' },
          { code: 'KeyE', label: 'E', width: 1, type: 'alpha' },
          { code: 'KeyR', label: 'R', width: 1, type: 'alpha' },
          { code: 'KeyT', label: 'T', width: 1, type: 'alpha' },
          { code: 'KeyY', label: 'Y', width: 1, type: 'alpha' },
          { code: 'KeyU', label: 'U', width: 1, type: 'alpha' },
          { code: 'KeyI', label: 'I', width: 1, type: 'alpha' },
          { code: 'KeyO', label: 'O', width: 1, type: 'alpha' },
          { code: 'KeyP', label: 'P', width: 1, type: 'alpha' },
          { code: 'Backspace', label: 'BACK', width: 1.5, type: 'accent' }
        ],
        [
          { code: 'Escape', label: 'ESC', width: 1.5, type: 'mod' },
          { code: 'KeyA', label: 'A', width: 1, type: 'alpha' },
          { code: 'KeyS', label: 'S', width: 1, type: 'alpha' },
          { code: 'KeyD', label: 'D', width: 1, type: 'alpha' },
          { code: 'KeyF', label: 'F', width: 1, type: 'alpha' },
          { code: 'KeyG', label: 'G', width: 1, type: 'alpha' },
          { code: 'KeyH', label: 'H', width: 1, type: 'alpha' },
          { code: 'KeyJ', label: 'J', width: 1, type: 'alpha' },
          { code: 'KeyK', label: 'K', width: 1, type: 'alpha' },
          { code: 'KeyL', label: 'L', width: 1, type: 'alpha' },
          { code: 'Enter', label: 'ENTER', width: 2.25, type: 'accent' }
        ],
        [
          { code: 'ShiftLeft', label: 'SHIFT', width: 1.75, type: 'mod' },
          { code: 'KeyZ', label: 'Z', width: 1, type: 'alpha' },
          { code: 'KeyX', label: 'X', width: 1, type: 'alpha' },
          { code: 'KeyC', label: 'C', width: 1, type: 'alpha' },
          { code: 'KeyV', label: 'V', width: 1, type: 'alpha' },
          { code: 'KeyB', label: 'B', width: 1, type: 'alpha' },
          { code: 'KeyN', label: 'N', width: 1, type: 'alpha' },
          { code: 'KeyM', label: 'M', width: 1, type: 'alpha' },
          { code: 'Comma', label: ',', width: 1, type: 'alpha' },
          { code: 'Period', label: '.', width: 1, type: 'alpha' },
          { code: 'Slash', label: '/', width: 1, type: 'alpha' },
          { code: 'ShiftRight', label: 'SHIFT', width: 1.5, type: 'mod' }
        ],
        [
          { code: 'ControlLeft', label: 'CTRL', width: 1.25, type: 'mod' },
          { code: 'AltLeft', label: 'ALT', width: 1.25, type: 'mod' },
          { code: 'Space', label: 'SPACE', width: 4.5, type: 'space' },
          { code: 'ContextMenu', label: 'FN', width: 1.25, type: 'mod' },
          { code: 'ArrowLeft', label: '◀', width: 1, type: 'accent' },
          { code: 'ArrowUp', label: '▲', width: 1, type: 'accent' },
          { code: 'ArrowDown', label: '▼', width: 1, type: 'accent' },
          { code: 'ArrowRight', label: '▶', width: 1, type: 'accent' }
        ]
      ]
    }
  };

  // --- Palettes & Themes ---
  const COLOR_THEMES = {
    'srt-crimson': {
      name: 'SRT Crimson & Slate',
      alphaBg: '#1e293b',
      alphaText: '#f8fafc',
      modBg: '#dc2626',
      modText: '#ffffff',
      accentBg: '#f59e0b',
      accentText: '#18181b',
      spaceBg: '#1e293b',
      caseColor: '#0f172a',
      plateColor: '#dc2626',
      rgbAccent: '#ef4444'
    },
    'retro-1984': {
      name: 'Retro Classic 1984',
      alphaBg: '#f5f0e6',
      alphaText: '#262626',
      modBg: '#d6cec2',
      modText: '#1c1917',
      accentBg: '#b91c1c',
      accentText: '#ffffff',
      spaceBg: '#f5f0e6',
      caseColor: '#e7ded0',
      plateColor: '#8c8275',
      rgbAccent: '#eab308'
    },
    'cyberpunk': {
      name: 'Cyberpunk Neon',
      alphaBg: '#131127',
      alphaText: '#00f6ff',
      modBg: '#2a164d',
      modText: '#ff007f',
      accentBg: '#ff007f',
      accentText: '#ffffff',
      spaceBg: '#00f6ff',
      caseColor: '#0a0814',
      plateColor: '#00f6ff',
      rgbAccent: '#00f6ff'
    },
    'stealth-blackout': {
      name: 'Stealth Blackout',
      alphaBg: '#141416',
      alphaText: '#a1a1aa',
      modBg: '#09090b',
      modText: '#71717a',
      accentBg: '#27272a',
      accentText: '#e4e4e7',
      spaceBg: '#141416',
      caseColor: '#09090b',
      plateColor: '#27272a',
      rgbAccent: '#00e5ff'
    },
    'botanical': {
      name: 'Botanical Garden',
      alphaBg: '#f1f5f2',
      alphaText: '#1b3b2b',
      modBg: '#234433',
      modText: '#e2ece6',
      accentBg: '#447a5f',
      accentText: '#ffffff',
      spaceBg: '#f1f5f2',
      caseColor: '#162e22',
      plateColor: '#8eb89b',
      rgbAccent: '#10b981'
    },
    'sakura': {
      name: 'Sakura Blossom',
      alphaBg: '#fff5f7',
      alphaText: '#6b2146',
      modBg: '#f9a8d4',
      modText: '#701a45',
      accentBg: '#ec4899',
      accentText: '#ffffff',
      spaceBg: '#fbcfe8',
      caseColor: '#be185d',
      plateColor: '#f472b6',
      rgbAccent: '#f43f5e'
    }
  };

  // Case Materials Definition
  const CASE_MATERIALS = {
    'aluminum': {
      name: 'Anodized Brushed Aluminum',
      roughness: 0.32,
      metalness: 0.88,
      clearcoat: 0.25,
      hasBrushedTexture: true
    },
    'frosted-poly': {
      name: 'Frosted Polycarbonate',
      roughness: 0.18,
      metalness: 0.05,
      transmission: 0.72,
      opacity: 0.92,
      transparent: true
    },
    'matte-abs': {
      name: 'Matte Polycarbonate',
      roughness: 0.75,
      metalness: 0.04,
      clearcoat: 0.0
    },
    'walnut': {
      name: 'Classic Walnut Wood',
      roughness: 0.65,
      metalness: 0.0,
      colorOverride: '#4a2f1b',
      hasWoodTexture: true
    }
  };

  // Switch Sound Audio Synthesizer
  class SwitchSoundEngine {
    constructor() {
      this.ctx = null;
      this.currentSwitch = 'blue';
      this.volume = 0.6;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playClick(isRelease = false) {
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();

      const now = this.ctx.currentTime;
      const pitchVar = 0.95 + Math.random() * 0.1;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';

      let baseFreq = 220;
      let duration = 0.04;
      let filterCutoff = 3500;
      let clickVol = this.volume;

      switch(this.currentSwitch) {
        case 'blue':
          baseFreq = isRelease ? 180 : 380;
          duration = 0.035;
          filterCutoff = 4800;
          break;
        case 'brown':
          baseFreq = isRelease ? 140 : 260;
          duration = 0.045;
          filterCutoff = 2800;
          break;
        case 'red':
          baseFreq = isRelease ? 130 : 210;
          duration = 0.05;
          filterCutoff = 2200;
          break;
        case 'silent':
          baseFreq = 110;
          duration = 0.03;
          filterCutoff = 1000;
          clickVol *= 0.4;
          break;
      }

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq * pitchVar, now);
      osc.frequency.exponentialRampToValueAtTime(50, now + duration);

      filter.frequency.setValueAtTime(filterCutoff, now);

      gain.gain.setValueAtTime(clickVol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration);

      if (this.currentSwitch === 'blue' && !isRelease) {
        const snapOsc = this.ctx.createOscillator();
        const snapGain = this.ctx.createGain();
        snapOsc.type = 'sawtooth';
        snapOsc.frequency.setValueAtTime(2200 * pitchVar, now);
        snapGain.gain.setValueAtTime(clickVol * 0.45, now);
        snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);
        snapOsc.connect(snapGain);
        snapGain.connect(this.ctx.destination);
        snapOsc.start(now);
        snapOsc.stop(now + 0.015);
      }
    }
  }

  // --- Main 3D Customizer Engine ---
  class Keyboard3DCustomizer {
    constructor(containerElement, options = {}) {
      this.container = containerElement;
      this.currentLayoutKey = options.initialLayout || '80';
      this.currentProfileKey = options.initialProfile || 'cherry';
      this.currentThemeKey = options.initialTheme || 'srt-crimson';
      this.currentCaseMatKey = options.initialCaseMat || 'aluminum';
      this.rgbMode = options.rgbMode || 'wave';
      this.rgbSpeed = 1.0;
      this.rgbBrightness = 1.0;
      this.rgbSolidColor = '#ef4444';
      this.isShineThrough = true;
      this.isPuddingCaps = false;
      this.currentBgColor = options.initialBgColor || '#0b0f19'; // Default Studio Dark

      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.controls = null;
      this.keyboardGroup = null;
      this.caseMesh = null;
      this.plateMesh = null;
      this.shadowPlane = null;
      this.ambientLight = null;
      this.keyMeshMap = new Map();
      this.pressedKeys = new Set();
      this.raycaster = new THREE.Raycaster();
      this.mouse = new THREE.Vector2();
      this.clock = new THREE.Clock();

      this.soundEngine = new SwitchSoundEngine();
      this.textureCache = new Map();

      // Procedural PBR Noise & Bump Textures
      this.pbtBumpTexture = this.generatePbtNoiseTexture();
      this.brushedBumpTexture = this.generateBrushedMetalTexture();
      this.woodTexture = this.generateWoodGrainTexture();

      this.stats = {
        totalPresses: 0,
        activeKeysCount: 0,
        lastKeyCode: 'None',
        lastKeyLabel: 'None',
        keyPressTimes: []
      };

      this.onKeyCallback = null;
      this.onLayoutChanged = null;
      this.onProfileChanged = null;

      this.initScene();
      this.setupEventListeners();
      this.loadLayout(this.currentLayoutKey);
      this.animate = this.animate.bind(this);
      requestAnimationFrame(this.animate);
    }

    // Procedural PBT Sandblasted Micro-Texture Generator
    generatePbtNoiseTexture() {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      const imgData = ctx.createImageData(size, size);
      const data = imgData.data;

      for (let i = 0; i < size * size * 4; i += 4) {
        // High-frequency subtle noise for matte PBT tactile grain
        const val = 120 + Math.floor(Math.random() * 45);
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = 255;
      }
      ctx.putImageData(imgData, 0, 0);

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(4, 4);
      return texture;
    }

    // Procedural Directional Brushed Metal Bump Texture
    generateBrushedMetalTexture() {
      const size = 512;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, size, size);

      // Horizontal brushed scratches
      for (let i = 0; i < 900; i++) {
        const y = Math.random() * size;
        const h = Math.random() * 2 + 0.5;
        const alpha = Math.random() * 0.18 + 0.05;
        const isDark = Math.random() > 0.5;
        ctx.fillStyle = isDark ? `rgba(30,30,30,${alpha})` : `rgba(255,255,255,${alpha})`;
        ctx.fillRect(0, y, size, h);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(3, 3);
      return texture;
    }

    // Procedural Organic Walnut Wood Grain Texture
    generateWoodGrainTexture() {
      const size = 512;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      // Base walnut tone
      ctx.fillStyle = '#4a2f1b';
      ctx.fillRect(0, 0, size, size);

      // Wood rings and fibers
      for (let x = 0; x < size; x++) {
        const factor = Math.sin(x * 0.05 + Math.sin(x * 0.01) * 8) * 0.5 + 0.5;
        const colorVal = Math.floor(55 + factor * 40);
        ctx.fillStyle = `rgba(${colorVal + 25}, ${colorVal}, ${Math.floor(colorVal * 0.6)}, 0.12)`;
        ctx.fillRect(x, 0, 1, size);
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
      texture.repeat.set(2, 2);
      return texture;
    }

    initScene() {
      this.scene = new THREE.Scene();
      // Set background color
      this.scene.background = new THREE.Color(this.currentBgColor);

      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || 560;
      this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);
      this.camera.position.set(0, 30, 26);

      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.18;
      this.container.appendChild(this.renderer.domElement);

      if (typeof THREE.OrbitControls !== 'undefined') {
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.06;
        this.controls.maxPolarAngle = Math.PI / 2.05;
        this.controls.minDistance = 14;
        this.controls.maxDistance = 75;
        this.controls.target.set(0, 0, 0);
      }

      // Studio Lighting
      this.ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
      this.scene.add(this.ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.32);
      keyLight.position.set(16, 32, 22);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 2048;
      keyLight.shadow.mapSize.height = 2048;
      keyLight.shadow.bias = -0.0005;
      this.scene.add(keyLight);

      const rimLight1 = new THREE.DirectionalLight(0xef4444, 0.55);
      rimLight1.position.set(-28, 14, -18);
      this.scene.add(rimLight1);

      const rimLight2 = new THREE.DirectionalLight(0x38bdf8, 0.55);
      rimLight2.position.set(28, 12, -18);
      this.scene.add(rimLight2);

      // Contact Shadow Floor
      const shadowPlaneGeo = new THREE.PlaneGeometry(140, 140);
      const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.4 });
      this.shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
      this.shadowPlane.rotation.x = -Math.PI / 2;
      this.shadowPlane.position.y = -1.2;
      this.shadowPlane.receiveShadow = true;
      this.scene.add(this.shadowPlane);

      this.keyboardGroup = new THREE.Group();
      this.scene.add(this.keyboardGroup);

      window.addEventListener('resize', () => this.handleResize());
    }

    // Interactive 3D Scene Background Controller
    setSceneBackground(colorHex) {
      this.currentBgColor = colorHex;
      if (!this.scene) return;

      if (!colorHex || colorHex === 'transparent') {
        this.scene.background = null;
        if (this.shadowPlane) this.shadowPlane.material.opacity = 0.35;
        if (this.ambientLight) this.ambientLight.intensity = 0.85;
      } else {
        const col = new THREE.Color(colorHex);
        this.scene.background = col;

        // Calculate luminance to adjust shadow & ambient light for realism
        const lum = 0.299 * col.r + 0.587 * col.g + 0.114 * col.b;
        if (lum > 0.6) {
          // Light background: stronger crisp shadow, slightly lower ambient
          if (this.shadowPlane) this.shadowPlane.material.opacity = 0.22;
          if (this.ambientLight) this.ambientLight.intensity = 0.95;
        } else {
          // Dark background: rich contrast
          if (this.shadowPlane) this.shadowPlane.material.opacity = 0.45;
          if (this.ambientLight) this.ambientLight.intensity = 0.82;
        }
      }
    }

    handleResize() {
      if (!this.container || !this.camera || !this.renderer) return;
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    }

    // High-Resolution 512px Dual-Canvas Generator with Soft Edge Diffusion
    createKeycapTextures(label, subLabel, widthUnits, type, theme) {
      const cacheKey = `${label}_${subLabel}_${widthUnits}_${type}_${this.currentThemeKey}_${this.isPuddingCaps}`;
      if (this.textureCache.has(cacheKey)) {
        return this.textureCache.get(cacheKey);
      }

      // Ultra-crisp 512px resolution
      const res = 512;
      const cW = Math.max(res, Math.round(res * Math.min(widthUnits, 2.5)));
      const cH = res;

      // 1. Diffuse Canvas (PBT Body + Translucent Double-Shot Inlay)
      const diffCanvas = document.createElement('canvas');
      diffCanvas.width = cW;
      diffCanvas.height = cH;
      const diffCtx = diffCanvas.getContext('2d');

      let bgColor = theme.alphaBg;
      let textColor = 'rgba(255, 255, 255, 0.92)';
      if (type === 'mod') bgColor = theme.modBg;
      else if (type === 'accent') bgColor = theme.accentBg;
      else if (type === 'space') bgColor = theme.spaceBg;

      diffCtx.fillStyle = bgColor;
      diffCtx.fillRect(0, 0, cW, cH);

      // Spherical dish shading
      const radGrad = diffCtx.createRadialGradient(cW / 2, cH / 2, 10, cW / 2, cH / 2, cW / 1.4);
      radGrad.addColorStop(0, 'rgba(255,255,255,0.08)');
      radGrad.addColorStop(1, 'rgba(0,0,0,0.22)');
      diffCtx.fillStyle = radGrad;
      diffCtx.fillRect(0, 0, cW, cH);

      // 2. Emissive Canvas (Pure Black + Glowing Legend Mask with Soft Edge Bleed)
      const emissCanvas = document.createElement('canvas');
      emissCanvas.width = cW;
      emissCanvas.height = cH;
      const emissCtx = emissCanvas.getContext('2d');

      emissCtx.fillStyle = '#000000';
      emissCtx.fillRect(0, 0, cW, cH);

      // Render crisp legends
      if (label) {
        const isIcon = ['▲', '▼', '◀', '▶'].includes(label);
        let fontSize = 135;
        if (label.length > 5) fontSize = 72;
        else if (label.length > 3) fontSize = 88;
        else if (isIcon) fontSize = 125;

        diffCtx.textAlign = 'center';
        diffCtx.textBaseline = 'middle';
        diffCtx.fillStyle = textColor;

        emissCtx.textAlign = 'center';
        emissCtx.textBaseline = 'middle';
        emissCtx.fillStyle = '#ffffff';

        // Outer glow pass on emissive mask for realistic double-shot bleed
        emissCtx.shadowColor = '#ffffff';
        emissCtx.shadowBlur = 12;

        if (subLabel) {
          diffCtx.font = 'bold 105px "JetBrains Mono", sans-serif';
          diffCtx.fillText(label, cW / 2, cH * 0.35);
          diffCtx.font = '500 95px "JetBrains Mono", sans-serif';
          diffCtx.fillText(subLabel, cW / 2, cH * 0.72);

          emissCtx.font = 'bold 105px "JetBrains Mono", sans-serif';
          emissCtx.fillText(label, cW / 2, cH * 0.35);
          emissCtx.font = '500 95px "JetBrains Mono", sans-serif';
          emissCtx.fillText(subLabel, cW / 2, cH * 0.72);
        } else {
          diffCtx.font = `bold ${fontSize}px "JetBrains Mono", "Hanken Grotesk", sans-serif`;
          diffCtx.fillText(label, cW / 2, cH / 2);

          emissCtx.font = `bold ${fontSize}px "JetBrains Mono", "Hanken Grotesk", sans-serif`;
          emissCtx.fillText(label, cW / 2, cH / 2);
        }
      }

      // Outer bezel line
      diffCtx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      diffCtx.lineWidth = 10;
      diffCtx.strokeRect(6, 6, cW - 12, cH - 12);

      const diffTexture = new THREE.CanvasTexture(diffCanvas);
      diffTexture.generateMipmaps = true;

      const emissTexture = new THREE.CanvasTexture(emissCanvas);
      emissTexture.generateMipmaps = true;

      const pack = { diffTexture, emissTexture };
      this.textureCache.set(cacheKey, pack);
      return pack;
    }

    // Procedural Keycap Mesh Factory with PBT Bump Mapping
    createKeycapMesh(keyData, theme, profile, unitPitch = 1.95) {
      const widthU = keyData.width || 1;
      const heightU = keyData.height || 1;
      const keyW = widthU * unitPitch - 0.12;
      const keyH = heightU * unitPitch - 0.12;
      const keyDepth = profile.keyDepth;

      const shape = new THREE.Shape();
      const radius = 0.14;
      const hw = keyW / 2;
      const hh = keyH / 2;

      shape.moveTo(-hw + radius, -hh);
      shape.lineTo(hw - radius, -hh);
      shape.quadraticCurveTo(hw, -hh, hw, -hh + radius);
      shape.lineTo(hw, hh - radius);
      shape.quadraticCurveTo(hw, hh, hw - radius, hh);
      shape.lineTo(-hw + radius, hh);
      shape.quadraticCurveTo(-hw, hh, -hw, hh - radius);
      shape.lineTo(-hw, -hh + radius);
      shape.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);

      const extrudeSettings = {
        steps: 1,
        depth: keyDepth,
        bevelEnabled: true,
        bevelThickness: profile.bevelThickness,
        bevelSize: 0.10,
        bevelOffset: -0.05,
        bevelSegments: 3
      };

      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geo.center();

      const { diffTexture, emissTexture } = this.createKeycapTextures(keyData.label, keyData.subLabel, widthU, keyData.type, theme);

      // PBR Material with PBT bump noise
      const mat = new THREE.MeshStandardMaterial({
        map: diffTexture,
        emissiveMap: emissTexture,
        emissive: new THREE.Color(theme.rgbAccent),
        emissiveIntensity: this.isShineThrough ? 1.85 : 0.05,
        bumpMap: this.pbtBumpTexture,
        bumpScale: 0.016, // subtle authentic sandblasted tactile micro-texture
        roughness: profile.roughness,
        metalness: 0.04
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      // Pudding translucent skirt bottom if toggled
      if (this.isPuddingCaps) {
        const skirtGeo = new THREE.BoxGeometry(keyW * 0.98, keyH * 0.98, keyDepth * 0.45);
        const skirtMat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          roughness: 0.15,
          transmission: 0.72,
          opacity: 0.92,
          transparent: true
        });
        const skirt = new THREE.Mesh(skirtGeo, skirtMat);
        skirt.position.z = -keyDepth * 0.25;
        mesh.add(skirt);
      }

      // Cherry MX switch cross stem underneath
      const stemMat = new THREE.MeshStandardMaterial({ color: 0xc42020, roughness: 0.5 });
      const stemGeo = new THREE.BoxGeometry(0.48, 0.48, 0.38);
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.z = -keyDepth / 2 - 0.18;
      mesh.add(stem);

      return mesh;
    }

    buildCaseAndPlate(layoutWidth, layoutHeight, theme) {
      const caseMatSettings = CASE_MATERIALS[this.currentCaseMatKey] || CASE_MATERIALS['aluminum'];
      let caseColor = caseMatSettings.colorOverride || theme.caseColor;

      let caseMaterial;
      if (caseMatSettings.hasWoodTexture) {
        // Natural Walnut Wood PBR
        caseMaterial = new THREE.MeshStandardMaterial({
          map: this.woodTexture,
          bumpMap: this.woodTexture,
          bumpScale: 0.035,
          roughness: caseMatSettings.roughness,
          metalness: 0.0
        });
      } else {
        caseMaterial = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(caseColor),
          roughness: caseMatSettings.roughness,
          metalness: caseMatSettings.metalness,
          clearcoat: caseMatSettings.clearcoat || 0,
          transmission: caseMatSettings.transmission || 0,
          opacity: caseMatSettings.opacity || 1.0,
          transparent: !!caseMatSettings.transparent,
          bumpMap: caseMatSettings.hasBrushedTexture ? this.brushedBumpTexture : null,
          bumpScale: caseMatSettings.hasBrushedTexture ? 0.022 : 0
        });
      }

      const margin = 1.6;
      const caseW = layoutWidth + margin * 2;
      const caseH = layoutHeight + margin * 1.8;
      const caseDepth = 2.2;

      const caseGeo = new THREE.BoxGeometry(caseW, caseDepth, caseH);
      this.caseMesh = new THREE.Mesh(caseGeo, caseMaterial);
      this.caseMesh.position.set(0, -caseDepth / 2 + 0.1, 0);
      this.caseMesh.receiveShadow = true;
      this.caseMesh.castShadow = true;
      this.keyboardGroup.add(this.caseMesh);

      // Aluminum / Brass Switch Mounting Plate
      const plateGeo = new THREE.BoxGeometry(layoutWidth + 0.4, 0.2, layoutHeight + 0.4);
      const plateMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(theme.plateColor),
        roughness: 0.22,
        metalness: 0.78
      });
      this.plateMesh = new THREE.Mesh(plateGeo, plateMat);
      this.plateMesh.position.set(0, -0.15, 0);
      this.plateMesh.receiveShadow = true;
      this.keyboardGroup.add(this.plateMesh);

      // Polished Brass weight bar
      const weightGeo = new THREE.BoxGeometry(caseW * 0.65, 0.15, caseH * 0.35);
      const weightMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.20, metalness: 0.90 });
      const weightMesh = new THREE.Mesh(weightGeo, weightMat);
      weightMesh.position.set(0, -caseDepth + 0.05, 0);
      this.keyboardGroup.add(weightMesh);

      // USB-C port cut-out
      const portGeo = new THREE.BoxGeometry(1.4, 0.5, 0.6);
      const portMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.8 });
      const portMesh = new THREE.Mesh(portGeo, portMat);
      portMesh.position.set(0, -0.4, -caseH / 2);
      this.keyboardGroup.add(portMesh);

      // Rubber feet
      const footGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.2, 16);
      const footMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });
      const feetOffsets = [
        [-caseW / 2 + 1.2, -caseH / 2 + 1.2],
        [caseW / 2 - 1.2, -caseH / 2 + 1.2],
        [-caseW / 2 + 1.2, caseH / 2 - 1.2],
        [caseW / 2 - 1.2, caseH / 2 - 1.2]
      ];
      feetOffsets.forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(footGeo, footMat);
        foot.position.set(fx, -caseDepth, fz);
        this.keyboardGroup.add(foot);
      });

      this.keyboardGroup.rotation.x = 0.095;
    }

    loadLayout(layoutKey) {
      const layoutData = KEYBOARD_LAYOUTS[layoutKey] || KEYBOARD_LAYOUTS['80'];
      const profile = KEY_PROFILES[this.currentProfileKey] || KEY_PROFILES['cherry'];
      this.currentLayoutKey = layoutKey;

      while (this.keyboardGroup.children.length > 0) {
        const obj = this.keyboardGroup.children[0];
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
        this.keyboardGroup.remove(obj);
      }
      this.keyMeshMap.clear();

      const theme = COLOR_THEMES[this.currentThemeKey];
      const unitPitch = 1.95;
      const rows = layoutData.rows;

      let maxRowWidth = 0;
      const rowWidths = rows.map(row => {
        let w = 0;
        row.forEach(k => { w += (k.width || 1) * unitPitch; });
        return w;
      });
      maxRowWidth = Math.max(...rowWidths);
      const totalHeight = rows.length * unitPitch;

      this.buildCaseAndPlate(maxRowWidth, totalHeight, theme);

      const startZ = -totalHeight / 2 + unitPitch / 2;

      rows.forEach((row, rowIndex) => {
        const rowZ = startZ + rowIndex * unitPitch;
        let currentX = -maxRowWidth / 2;

        row.forEach(keyData => {
          const widthU = keyData.width || 1;
          const keyWidth = widthU * unitPitch;

          if (keyData.type === 'spacer') {
            currentX += keyWidth;
            return;
          }

          const keyMesh = this.createKeycapMesh(keyData, theme, profile, unitPitch);
          const posX = currentX + keyWidth / 2;
          const posY = profile.keyDepth / 2 + 0.05;
          const posZ = rowZ;

          keyMesh.position.set(posX, posY, posZ);
          keyMesh.userData = { code: keyData.code, keyData: keyData };

          const rgbLight = new THREE.PointLight(theme.rgbAccent, 0.45, 3.2);
          rgbLight.position.set(0, 0, -0.4);
          keyMesh.add(rgbLight);

          this.keyboardGroup.add(keyMesh);

          this.keyMeshMap.set(keyData.code, {
            mesh: keyMesh,
            keyData: keyData,
            baseY: posY,
            targetY: posY,
            isPressed: false,
            light: rgbLight,
            emissiveBoost: 0,
            material: keyMesh.material
          });

          currentX += keyWidth;
        });
      });

      this.fitCameraToLayout(maxRowWidth, totalHeight);

      if (this.onLayoutChanged) this.onLayoutChanged(layoutData);
      if (this.onProfileChanged) this.onProfileChanged(profile);
    }

    fitCameraToLayout(layoutWidth, layoutHeight) {
      if (!this.camera || !this.controls) return;
      const dist = Math.max(layoutWidth * 0.95, layoutHeight * 1.5, 23);
      this.camera.position.set(0, dist * 0.92, dist * 0.85);
      this.controls.target.set(0, 0, 0);
      this.controls.update();
    }

    setupEventListeners() {
      window.addEventListener('keydown', (e) => {
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
          if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
          }
        }
        this.triggerKeyDown(e.code);
      });

      window.addEventListener('keyup', (e) => {
        this.triggerKeyUp(e.code);
      });

      const onPointerDown = (e) => {
        const rect = this.renderer.domElement.getBoundingClientRect();
        this.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.keyboardGroup.children, true);

        if (intersects.length > 0) {
          let topObj = intersects[0].object;
          while (topObj.parent && topObj.parent !== this.keyboardGroup) {
            topObj = topObj.parent;
          }
          if (topObj.userData && topObj.userData.code) {
            const code = topObj.userData.code;
            this.triggerKeyDown(code);
            setTimeout(() => this.triggerKeyUp(code), 120);
          }
        }
      };

      this.renderer.domElement.addEventListener('pointerdown', onPointerDown);
    }

    triggerKeyDown(code) {
      this.soundEngine.init();
      const profile = KEY_PROFILES[this.currentProfileKey] || KEY_PROFILES['cherry'];
      
      const keyEntry = this.keyMeshMap.get(code);
      if (keyEntry) {
        if (!keyEntry.isPressed) {
          keyEntry.isPressed = true;
          keyEntry.targetY = keyEntry.baseY - profile.travelMm;
          keyEntry.emissiveBoost = 4.2;
          this.soundEngine.playClick(false);

          if (keyEntry.light) {
            keyEntry.light.intensity = 2.8 * this.rgbBrightness;
          }
        }
      }

      this.pressedKeys.add(code);
      this.stats.totalPresses++;
      this.stats.lastKeyCode = code;
      this.stats.lastKeyLabel = keyEntry ? (keyEntry.keyData.label || code) : code;
      this.stats.activeKeysCount = this.pressedKeys.size;
      this.stats.keyPressTimes.push(Date.now());

      const cutoff = Date.now() - 60000;
      this.stats.keyPressTimes = this.stats.keyPressTimes.filter(t => t > cutoff);

      if (this.onKeyCallback) {
        this.onKeyCallback(this.stats, keyEntry ? keyEntry.keyData : null, 'down');
      }
    }

    triggerKeyUp(code) {
      const keyEntry = this.keyMeshMap.get(code);
      if (keyEntry) {
        keyEntry.isPressed = false;
        keyEntry.targetY = keyEntry.baseY;
        this.soundEngine.playClick(true);
      }
      this.pressedKeys.delete(code);
      this.stats.activeKeysCount = this.pressedKeys.size;

      if (this.onKeyCallback) {
        this.onKeyCallback(this.stats, keyEntry ? keyEntry.keyData : null, 'up');
      }
    }

    setKeyProfile(profileKey) {
      if (!KEY_PROFILES[profileKey]) return;
      this.currentProfileKey = profileKey;
      this.loadLayout(this.currentLayoutKey);
    }

    setTheme(themeKey) {
      if (!COLOR_THEMES[themeKey]) return;
      this.currentThemeKey = themeKey;
      this.textureCache.clear();
      this.loadLayout(this.currentLayoutKey);
    }

    setCaseMaterial(caseKey) {
      if (!CASE_MATERIALS[caseKey]) return;
      this.currentCaseMatKey = caseKey;
      this.loadLayout(this.currentLayoutKey);
    }

    setSwitchType(switchType) {
      this.soundEngine.currentSwitch = switchType;
    }

    setRgbMode(mode) {
      this.rgbMode = mode;
    }

    togglePudding(enable) {
      this.isPuddingCaps = !!enable;
      this.textureCache.clear();
      this.loadLayout(this.currentLayoutKey);
    }

    toggleShineThrough(enable) {
      this.isShineThrough = !!enable;
      this.keyMeshMap.forEach(entry => {
        if (entry.material) {
          entry.material.emissiveIntensity = this.isShineThrough ? 1.85 : 0.05;
        }
      });
    }

    setCameraPreset(preset) {
      if (!this.camera || !this.controls) return;
      switch(preset) {
        case 'angled':
          this.camera.position.set(0, 26, 22);
          break;
        case 'top':
          this.camera.position.set(0, 36, 0.1);
          break;
        case 'front':
          this.camera.position.set(0, 14, 28);
          break;
        case 'isometric':
          this.camera.position.set(24, 24, 24);
          break;
      }
      this.controls.target.set(0, 0, 0);
      this.controls.update();
    }

    animate() {
      requestAnimationFrame(this.animate);

      const delta = this.clock.getDelta();
      const elapsed = this.clock.getElapsedTime();

      if (this.controls) this.controls.update();

      const baseIntensity = this.isShineThrough ? (1.85 * this.rgbBrightness) : 0.05;

      this.keyMeshMap.forEach((entry) => {
        entry.mesh.position.y += (entry.targetY - entry.mesh.position.y) * 24 * delta;

        if (entry.emissiveBoost > 0) {
          entry.emissiveBoost = Math.max(0, entry.emissiveBoost - delta * 6.5);
        }

        if (this.rgbMode === 'wave') {
          const hue = (elapsed * 0.3 * this.rgbSpeed + (entry.mesh.position.x * 0.04) + (entry.mesh.position.z * 0.06)) % 1;
          const color = new THREE.Color().setHSL(hue, 1.0, 0.5);

          if (entry.light) {
            entry.light.color.copy(color);
            entry.light.intensity = 0.85 * this.rgbBrightness;
          }
          if (entry.material) {
            entry.material.emissive.copy(color);
            entry.material.emissiveIntensity = baseIntensity + entry.emissiveBoost;
          }
        } else if (this.rgbMode === 'breathing') {
          const pulse = (0.5 + 0.5 * Math.sin(elapsed * 2.5 * this.rgbSpeed));
          const theme = COLOR_THEMES[this.currentThemeKey];
          const color = new THREE.Color(theme.rgbAccent);

          if (entry.light) {
            entry.light.color.copy(color);
            entry.light.intensity = pulse * this.rgbBrightness;
          }
          if (entry.material) {
            entry.material.emissive.copy(color);
            entry.material.emissiveIntensity = (baseIntensity * pulse) + entry.emissiveBoost;
          }
        } else if (this.rgbMode === 'reactive') {
          const theme = COLOR_THEMES[this.currentThemeKey];
          const color = new THREE.Color(theme.rgbAccent);

          if (entry.light) {
            entry.light.color.copy(color);
            entry.light.intensity = Math.max(0.15 * this.rgbBrightness, entry.light.intensity - delta * 3.5);
          }
          if (entry.material) {
            entry.material.emissive.copy(color);
            entry.material.emissiveIntensity = 0.2 + entry.emissiveBoost * 1.5;
          }
        } else if (this.rgbMode === 'solid') {
          const color = new THREE.Color(this.rgbSolidColor);
          if (entry.light) {
            entry.light.color.copy(color);
            entry.light.intensity = 0.85 * this.rgbBrightness;
          }
          if (entry.material) {
            entry.material.emissive.copy(color);
            entry.material.emissiveIntensity = baseIntensity + entry.emissiveBoost;
          }
        } else if (this.rgbMode === 'off') {
          if (entry.light) entry.light.intensity = 0;
          if (entry.material) entry.material.emissiveIntensity = 0.05 + entry.emissiveBoost;
        }
      });

      this.renderer.render(this.scene, this.camera);
    }
  }

  window.Keyboard3DCustomizer = Keyboard3DCustomizer;
  window.KEYBOARD_LAYOUTS = KEYBOARD_LAYOUTS;
  window.KEY_PROFILES = KEY_PROFILES;
  window.COLOR_THEMES = COLOR_THEMES;
  window.CASE_MATERIALS = CASE_MATERIALS;

})(window);
