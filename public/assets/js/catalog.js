// Keep IDs stable because they are used in product links and saved carts.
window.redlineCatalog = {
  categories: [
    { id: 'boards', name: 'Development boards', icon: 'chip' },
    { id: 'network', name: 'Network gear', icon: 'wifi' },
    { id: 'identity', name: 'Security keys', icon: 'key' },
    { id: 'bench', name: 'Bench instruments', icon: 'wave' }
  ],
  products: [
    {
      id: 'signal-one', name: 'Signal One', category: 'bench', price: 18900, sku: 'RL-S01',
      type: 'Handheld electronics tester', alt: 'Black handheld tester with a red waveform display and a rotary dial',
      detail: 'Trace a signal on a prototype without returning to your laptop. Signal One puts a status display, physical controls, and wired bench connections in a handheld enclosure.',
      specs: { Display: 'OLED waveform display', Controls: 'Rotary dial and buttons', Interface: 'USB-C and wired test leads', Use: 'Low-voltage prototype diagnostics' },
      box: 'Handheld tester, USB-C cable, and wired test leads.'
    },
    {
      id: 'bench-uno', name: 'Bench Uno R3', category: 'boards', price: 2850, sku: 'RL-U03',
      type: 'Arduino-compatible board', alt: 'Blue microcontroller board with row headers and a USB-B connector',
      detail: 'A familiar microcontroller board for learning digital inputs, reading sensors, and working through small electronics projects.',
      specs: { Microcontroller: 'ATmega328P', 'Logic level': '5 V', Interface: 'USB-B', Layout: 'Uno-compatible headers' },
      box: 'Development board and USB cable.'
    },
    {
      id: 'esp32-s3', name: 'ESP32-S3 Dev Board', category: 'boards', price: 4200, sku: 'RL-E32',
      type: 'Wi-Fi and BLE microcontroller', alt: 'Compact ESP32-S3 board with a dark circuit board and USB connector',
      detail: 'Prototype connected sensors, dashboards, and small automation projects. The compact board fits on a breadboard and provides easy access to the microcontroller pins.',
      specs: { Platform: 'ESP32-S3', 'Wireless': '2.4 GHz Wi-Fi and Bluetooth LE', Interface: 'USB-C', Mount: 'Breadboard headers' },
      box: 'Development board and pinout card.'
    },
    {
      id: 'link-ac', name: 'Link AC WLAN Adapter', category: 'network', price: 7250, sku: 'RL-W02',
      type: 'Dual-band USB Wi-Fi adapter', alt: 'Black USB Wi-Fi adapter with a single external antenna',
      detail: 'Add Wi-Fi connectivity to a desktop or lab workstation. The external antenna can be angled to suit the position of the computer and nearby router.',
      specs: { 'Wi-Fi bands': '2.4 GHz and 5 GHz', Interface: 'USB-A', Antenna: 'External, adjustable', Use: 'Wireless networking' },
      box: 'USB WLAN adapter and antenna.'
    },
    {
      id: 'identity-key', name: 'Identity Key C', category: 'identity', price: 9600, sku: 'RL-K02',
      type: 'FIDO2 USB security key', alt: 'Flat black USB-C security key with a red touch surface',
      detail: 'Sign in to compatible accounts with a physical key. Its slim body fits on a keyring so it can travel between a laptop and a workstation.',
      specs: { Protocol: 'FIDO2', Connector: 'USB-C', Confirmation: 'Touch sensor', Compatibility: 'Services that support FIDO2 security keys' },
      box: 'USB-C security key and keyring loop.'
    },
    {
      id: 'trace-eight', name: 'Trace Eight', category: 'bench', price: 11500, sku: 'RL-L08',
      type: '8-channel USB logic analyzer', alt: 'Compact black logic analyzer with clipped ribbon probes',
      detail: 'View the timing of multiple digital lines while checking a board you are building. The compact enclosure leaves room for a breadboard and probes on a crowded bench.',
      specs: { Channels: '8 digital inputs', Interface: 'USB', Probes: 'Clip leads', Use: 'Low-voltage digital signal timing' },
      box: 'Logic analyzer, USB cable, and eight-channel lead set.'
    },
    {
      id: 'pocket-scope', name: 'Pocket Scope', category: 'bench', price: 14900, sku: 'RL-O01',
      type: 'Portable oscilloscope', alt: 'Portable black and red oscilloscope showing an illuminated waveform',
      detail: 'See waveform shape and timing directly on a small display. Use the handheld scope for low-voltage sensors, breadboard experiments, and basic circuit checks.',
      specs: { Display: 'Integrated color screen', Channels: 'Two inputs', Controls: 'Dial and navigation buttons', Use: 'Low-voltage waveform viewing' },
      box: 'Portable oscilloscope, probe lead, and USB charging cable.'
    },
    {
      id: 'patch-check', name: 'Patch Check', category: 'network', price: 3650, sku: 'RL-N08',
      type: 'RJ45 Ethernet cable tester', alt: 'Black Ethernet cable tester with a vertical row of LED indicators',
      detail: 'Check continuity and pin order on an unplugged Ethernet patch lead before installing it. Separate transmitter and remote modules let you check opposite ends of a cable run.',
      specs: { Port: 'RJ45', Readout: 'Per-pin LEDs', Modules: 'Main and remote units', Use: 'Continuity and wire order' },
      box: 'Main tester and detachable remote unit.'
    },
    {
      id: 'isolink', name: 'IsoLink USB', category: 'bench', price: 5900, sku: 'RL-I02',
      type: 'USB isolation adapter', alt: 'Small black USB isolation adapter with a translucent case',
      detail: 'Separate the USB connection between a compatible low-power development device and a host for bench diagnostics and electronics prototyping.',
      specs: { Interface: 'USB-A input and output', Enclosure: 'Translucent smoke housing', Format: 'Inline adapter', Use: 'Low-power bench peripherals' },
      box: 'Inline USB isolation adapter.'
    }
  ]
};
